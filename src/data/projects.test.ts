import { describe, it, expect } from 'vitest';
import { getProjects } from 'data/projects';

describe(`getProjects`, () => {
  it(`returns all 8 projects`, () => {
    expect(getProjects()).toHaveLength(8);
  });

  it(`each project has required fields`, () => {
    getProjects().forEach((project) => {
      expect(project.id).toBeTruthy();
      expect(project.title).toBeTruthy();
      expect(project.image).toBeTruthy();
      expect(project.settings.color).toBeTruthy();
    });
  });

  it(`no two projects share the same id`, () => {
    const ids = getProjects().map((p) => p.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
});
