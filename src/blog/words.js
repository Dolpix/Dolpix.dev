const WORDS = ['devlogs', 'breakdowns', 'shaders', 'netcode', 'voxels', 'ECS', 'bevy', 'unity', 'rust', 'C#', 'rollback', 'game feel', 'tooling', 'profiling', 'post mortem', 'prototyping', 'game jams', 'replication', 'pathfinding', 'frame budget'];

export const wordWall = (times = 14) => WORDS.join(' · ').concat(' · ').repeat(times);
