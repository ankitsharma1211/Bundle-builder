const endpoint =
  "https://swaticosmetics-test.myshopify.com/api/2023-10/graphql.json";

export async function fetchProducts() {
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-Shopify-Storefront-Access-Token": "76f2786ca8fb0ae8a6792d9c63b339aa",
    },
    body: JSON.stringify({
      query: `
            {
                products(first: 12) {
                    edges {
                        node {
                            id
                            title
                            images(first: 1) {
                                edges {
                                    node {
                                        src
                                    }
                                }
                            }
                        }
                    }
                }
            }
            `,
    }),
  });

  const data = await res.json();
  return data.data.products.edges.map((edge) => edge.node);
}
