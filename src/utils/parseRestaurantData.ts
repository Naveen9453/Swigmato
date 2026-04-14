export const parseRestaurantData = (data) => {
  const cards = data?.data?.cards || [];

  let restaurant = null;
  let offers = [];
  let bestDeals = [];
  let categories = [];

  // 🔍 Loop through all cards
  cards.forEach((c) => {
    const card = c?.card?.card;

    // ✅ Restaurant Info
    if (card?.["@type"]?.includes("Restaurant")) {
      restaurant = card?.info;
    }

    // ✅ Offers
    if (card?.gridElements?.infoWithStyle?.offers) {
      offers = card.gridElements.infoWithStyle.offers;
    }

    // ✅ Menu + Deals (groupedCard)
    if (c?.groupedCard) {
      const regularCards = c.groupedCard?.cardGroupMap?.REGULAR?.cards || [];

      regularCards.forEach((section) => {
        const secCard = section?.card?.card;

        // 🔥 Best Deals (carousel)
        if (secCard?.carousel) {
          bestDeals.push(...secCard.carousel.map((c) => c?.dish?.info));
        }

        // 🍽️ Menu Sections
        let items = [];

        // Case 1: direct
        if (secCard?.itemCards) {
          items = secCard.itemCards.map((i) => i.card.info);
        }

        // Case 2: nested categories
        if (secCard?.categories) {
          items = secCard.categories.flatMap(
            (cat) => cat.itemCards?.map((i) => i.card.info) || [],
          );
        }

        if (items.length > 0) {
          categories.push({
            title: secCard?.title,
            items,
          });
        }
      });
    }
  });

  return {
    restaurant,
    offers,
    bestDeals,
    categories,
  };
};
