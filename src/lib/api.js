// Fields:
/** 'product_name',
  'brands',
  'quantity',
  'image_front_url',
  'nutriscore_grade',
  'nova_group',
  'ingredients_text',
  'allergens_tags',
  'nutriments',
*/
export async function fetchProduct(barcode) {
  const url = `https://world.openfoodfacts.org/api/v3/product/${encodeURIComponent(barcode)}?fields=all`;

  const userAgent = "FoodScanner v1";
  const auth = `Basic ${btoa("off:off")}`;

  try {
    const response = await fetch(url, {
      headers: {
        "User-Agent": userAgent,
        Authorization: auth,
      },
    });

    console.log(response);

    if (response.status === 404) {
      return {
        found: false,
      };
    }

    if (!response.ok) {
      return {
        found: false,
        error: true,
      };
    }

    const data = await response.json();

    return {
      found: true,
      product: data.product,
    };
  } catch (error) {
    console.error(error);
  }
}
