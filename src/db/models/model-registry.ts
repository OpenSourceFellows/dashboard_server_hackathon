// Models must be imported here and added to the Models array
// before they can be used in the app. They get associated with
// the Sequelize instance on its creation.
import Admin from '@db/models/Admin.ts';
import { AdvocacyGroup } from '@db/models/AdvocacyGroup.ts';
import Constituent from '@db/models/Constituent.ts';
import Transaction from '@db/models/Transaction.ts';
import { LetterTemplate } from '@db/models/LetterTemplate.ts';
import { Campaign } from '@db/models/Campaign.ts';
import { LetterStatus } from '@db/models/LetterStatus.ts';
import { LetterType } from '@db/models/LetterType.ts';
import { Letter } from '@db/models/Letter.ts';

const ModelRegistry = [
  Admin,
  AdvocacyGroup,
  Constituent,
  Transaction,
  LetterStatus,
  LetterType,
  Letter,
  LetterTemplate,
  Campaign,
  LetterStatus,
  LetterType,
  Letter,
];

export default ModelRegistry;
