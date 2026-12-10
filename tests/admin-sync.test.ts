import { describe, expect, it, vi } from 'vitest';
import type { Prisma } from '@prisma/client';
import { syncPrerequisites, syncApplicationProject } from '@/lib/server/admin-sync';
import { applications } from '@/content/curriculum';
describe('normalized administrator relationships', () => {
  it('rejects circular prerequisites before changing relationships', async () => {
    const tx = {
      topic: { count: vi.fn(async () => 1) },
      topicPrerequisite: {
        findMany: vi.fn(async () => [{ topicId: 'a', prerequisiteId: 'b' }]),
        deleteMany: vi.fn(),
        createMany: vi.fn(),
      },
    };
    await expect(
      syncPrerequisites(tx as unknown as Prisma.TransactionClient, 'b', { prerequisites: ['a'] }),
    ).rejects.toMatchObject({ code: 'PREREQUISITE_CYCLE' });
    expect(tx.topicPrerequisite.deleteMany).not.toHaveBeenCalled();
  });
  it('persists valid prerequisite edges without duplicate rows', async () => {
    const tx = {
      topic: { count: vi.fn(async () => 1) },
      topicPrerequisite: {
        findMany: vi.fn(async () => []),
        deleteMany: vi.fn(),
        createMany: vi.fn(),
      },
    };
    await syncPrerequisites(tx as unknown as Prisma.TransactionClient, 'b', {
      prerequisites: ['a', 'a'],
    });
    expect(tx.topicPrerequisite.createMany).toHaveBeenCalledWith({
      data: [{ topicId: 'b', prerequisiteId: 'a' }],
    });
  });
  it('keeps application project steps in sync with the project API', async () => {
    const tx = { miniProject: { upsert: vi.fn() } };
    const application = {
      ...applications[0],
      projectSteps: ['Plan the function', 'Test an edge case'],
    };
    await syncApplicationProject(
      tx as unknown as Prisma.TransactionClient,
      application.id,
      JSON.parse(JSON.stringify(application)),
      'PUBLISHED',
    );
    expect(tx.miniProject.upsert).toHaveBeenCalledWith(
      expect.objectContaining({
        update: expect.objectContaining({
          content: expect.objectContaining({ steps: application.projectSteps }),
        }),
      }),
    );
  });
});
