import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { MetadataService } from './metadata.service';

describe('MetadataService', () => {
  it('publishes the professional email and role in the Person structured data', () => {
    TestBed.inject(MetadataService).setDefaultMetadata();

    const data = JSON.parse(document.getElementById('person-jsonld')!.textContent!);
    expect(data).toMatchObject({
      '@type': 'Person',
      email: 'johalsandeepg@gmail.com',
      jobTitle: 'Software Developer II',
    });
  });
});
