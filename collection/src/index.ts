import { defineCollection } from '@adaptivebehaviour/manifesto/src/registry';
import { validateRecordsJson } from '@adaptivebehaviour/manifesto/src/schema';
import records from './records.json';

function register(): void {
  validateRecordsJson('netmaps/records.json', records);
}

export const netmaps = defineCollection({ id: 'netmaps', dependsOn: ['manifesto'], register });
