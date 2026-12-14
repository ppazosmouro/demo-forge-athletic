import { setProductMetafields } from './admin-graphql.js';

const [, , productId, key = 'materials', value = 'Recycled stainless steel'] =
  process.argv;

if (!productId) {
  console.error(
    'Usage: node --env-file=.env src/sync-product-metafields.js <product-id-or-gid> [key] [value]'
  );
  process.exit(1);
}

try {
  const metafields = await setProductMetafields(productId, [
    {
      namespace: 'specs',
      key,
      type: 'single_line_text_field',
      value,
    },
  ]);

  console.log(`Updated ${metafields.length} metafield(s):`);
  for (const metafield of metafields) {
    console.log(`- ${metafield.namespace}.${metafield.key} = ${metafield.value}`);
  }
} catch (error) {
  console.error('Sync failed:', error.message);
  process.exit(1);
}
