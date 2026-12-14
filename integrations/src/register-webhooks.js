import { adminGraphQL } from './admin-graphql.js';

const callbackUrl = process.env.WEBHOOK_CALLBACK_URL;

const TOPICS = [
  'PRODUCTS_UPDATE',
  'ORDERS_CREATE',
  'APP_UNINSTALLED',
];

if (!callbackUrl) {
  console.error('WEBHOOK_CALLBACK_URL is required.');
  process.exit(1);
}

const mutation = `
  #graphql
  mutation WebhookCreate($topic: WebhookSubscriptionTopic!, $webhookSubscription: WebhookSubscriptionInput!) {
    webhookSubscriptionCreate(
      topic: $topic
      webhookSubscription: $webhookSubscription
    ) {
      webhookSubscription {
        id
        topic
        endpoint {
          __typename
          ... on WebhookHttpEndpoint {
            callbackUrl
          }
        }
      }
      userErrors {
        field
        message
      }
    }
  }
`;

for (const topic of TOPICS) {
  try {
    const data = await adminGraphQL(mutation, {
      topic,
      webhookSubscription: {
        callbackUrl,
        format: 'JSON',
      },
    });

    const result = data.webhookSubscriptionCreate;

    if (result.userErrors.length > 0) {
      console.error(`${topic}:`, result.userErrors);
      continue;
    }

    console.log(`${topic}: ${result.webhookSubscription.id}`);
  } catch (error) {
    console.error(`${topic} failed:`, error.message);
  }
}
