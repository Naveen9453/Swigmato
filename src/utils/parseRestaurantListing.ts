export const parseRestaurantListing = (data) => {
  const cards = data?.data?.cards || [];

  let whatsOnMind = [];
  let topChains = [];
  let restaurants = [];

  cards.forEach((c) => {
    const card = c?.card?.card;

    // 🔥 1. What's on your mind (imageGridCards)
    if (
      card?.id?.toLowerCase().includes("whats_on_your_mind") ||
      card?.header?.title?.toLowerCase().includes("what")
    ) {
      whatsOnMind =
        card?.imageGridCards?.info ||
        card?.gridElements?.infoWithStyle?.info ||
        [];
    }

    // 🔥 2. Top restaurant chains
    if (
      card?.header?.title?.toLowerCase().includes("top") &&
      card?.gridElements?.infoWithStyle?.restaurants
    ) {
      topChains = card.gridElements.infoWithStyle.restaurants.map(
        (r) => r?.info,
      );
    }

    // 🔥 3. Restaurant list (MAIN LIST)
    if (
      card?.gridElements?.infoWithStyle?.restaurants &&
      !card?.header?.title?.toLowerCase().includes("top")
    ) {
      restaurants.push(
        ...card.gridElements.infoWithStyle.restaurants.map((r) => r?.info),
      );
    }
  });

  return {
    whatsOnMind,
    topChains,
    restaurants,
  };
};
