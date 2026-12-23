import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import BeyondCodeSection from './index';

const mockRoles = [
  { title: `Part-time Faculty`, org: `Humber College` },
  { title: `VP of Technical`, org: `WushuCanada` },
];
const mockCertifications = [
  {
    name: `Apollo Graph Developer`,
    issuer: `Apollo GraphQL`,
    year: 2025,
  },
  {
    name: `PADI Open Water Diver`,
    issuer: `PADI`,
    year: 2022,
  },
];

describe(`BeyondCodeSection`, () => {
  it(`renders "BEYOND CODE" eyebrow label`, () => {
    render(
      <BeyondCodeSection
        roles={mockRoles}
        certifications={mockCertifications}
      />
    );
    expect(screen.getByText(`BEYOND CODE`)).toBeTruthy();
  });

  it(`renders each role as title — org`, () => {
    render(
      <BeyondCodeSection
        roles={mockRoles}
        certifications={mockCertifications}
      />
    );
    expect(screen.getByText(`Part-time Faculty — Humber College`)).toBeTruthy();
    expect(screen.getByText(`VP of Technical — WushuCanada`)).toBeTruthy();
  });

  it(`renders every certification it receives`, () => {
    render(
      <BeyondCodeSection
        roles={mockRoles}
        certifications={mockCertifications}
      />
    );
    expect(screen.getByText(`PADI Open Water Diver`)).toBeTruthy();
    expect(screen.getByText(`Apollo Graph Developer`)).toBeTruthy();
  });
});
