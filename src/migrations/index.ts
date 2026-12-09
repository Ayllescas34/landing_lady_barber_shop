import * as migration_20261112_224215_initial from './20261112_224215_initial';
import * as migration_20261112_230000_seed_services from './20261112_230000_seed_services';
import * as migration_20261112_235105_customer_emails from './20261112_235105_customer_emails';
import * as migration_20261209_171517_whatsapp_martes from './20261209_171517_whatsapp_martes';

export const migrations = [
  {
    up: migration_20261112_224215_initial.up,
    down: migration_20261112_224215_initial.down,
    name: '20261112_224215_initial',
  },
  {
    up: migration_20261112_230000_seed_services.up,
    down: migration_20261112_230000_seed_services.down,
    name: '20261112_230000_seed_services',
  },
  {
    up: migration_20261112_235105_customer_emails.up,
    down: migration_20261112_235105_customer_emails.down,
    name: '20261112_235105_customer_emails',
  },
  {
    up: migration_20261209_171517_whatsapp_martes.up,
    down: migration_20261209_171517_whatsapp_martes.down,
    name: '20261209_171517_whatsapp_martes'
  },
];
