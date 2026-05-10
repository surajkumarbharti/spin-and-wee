const fetch = require('node-fetch');

exports.handler = async (event) => {

  // Sirf POST allow karo
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const { discount_percent } = JSON.parse(event.body);

  // Random unique code banao
  const unique = Math.random().toString(36).substring(2, 7).toUpperCase();
  const code = `MAKH${discount_percent}-${unique}`;

  // Shopify API call
  const response = await fetch(
    `https://${process.env.SHOP_DOMAIN}/admin/api/2024-01/price_rules.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': process.env.SHOPIFY_TOKEN
      },
      body: JSON.stringify({
        price_rule: {
          title: code,
          target_type: 'line_item',
          target_selection: 'all',
          allocation_method: 'across',
          value_type: 'percentage',
          value: `-${discount_percent}.0`,
          customer_selection: 'all',
          starts_at: new Date().toISOString(),
          // 24 ghante mein expire
          ends_at: new Date(Date.now() + 24*60*60*1000).toISOString(),
          usage_limit: 1  // Sirf ek baar use hoga
        }
      })
    }
  );

  const priceRule = await response.json();
  const ruleId = priceRule.price_rule.id;

  // Ab discount code banao us rule ke liye
  const codeResponse = await fetch(
    `https://${process.env.SHOP_DOMAIN}/admin/api/2024-01/price_rules/${ruleId}/discount_codes.json`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Shopify-Access-Token': process.env.SHOPIFY_TOKEN
      },
      body: JSON.stringify({ discount_code: { code: code } })
    }
  );

  const discountCode = await codeResponse.json();

  return {
    statusCode: 200,
    headers: { 'Access-Control-Allow-Origin': '*' },
    body: JSON.stringify({
      code: discountCode.discount_code.code,
      expires_at: new Date(Date.now() + 24*60*60*1000).toISOString()
    })
  };
};
