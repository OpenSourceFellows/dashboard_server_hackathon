// Models must be imported here and added to the Models array
// before they can be used in the app. They get associated with
// the Sequelize instance on its creation.
import Admin from '@db/models/Admin.ts';
import AdvocacyGroup from './AdvocacyGroup.ts';
import Constituent from '@db/models/Constituent.ts';
import Transaction from './Transaction.ts';

const ModelRegistry = [
  Admin,
  AdvocacyGroup,
  Constituent,  
  Transaction,
];

export default ModelRegistry;
