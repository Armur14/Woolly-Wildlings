const products = [
    // GARLANDS
    { slug: 'garland-strawberry', title: 'Strawberry & Wool Flower Felt Garland', price: 35.00, postage: 3.55, hasPlus: true, category: 'Garlands' },
    { slug: 'garland-heart', title: 'Needle Felted Heart Garland', price: 18.00, postage: 3.55, hasPlus: false, category: 'Garlands' },
    { slug: 'garland-celestial', title: 'Star & Moon Rustic Celestial Garland', price: 23.00, postage: 3.55, hasPlus: false, category: 'Garlands' },
    { slug: 'garland-vegetable', title: 'Needle Felted Vegetable Garden Garland', price: 35.00, postage: 3.55, hasPlus: false, category: 'Garlands' },
    { slug: 'garland-spring-flower', title: 'Woolly Flower Spring Garland', price: 24.00, postage: 3.55, hasPlus: true, category: 'Garlands' },
    { slug: 'garland-rustic-star', title: 'Rustic Star Garland', price: 23.00, postage: 3.55, hasPlus: false, category: 'Garlands' },
    { slug: 'garland-pink-strawberry', title: 'Pink Strawberry & Flower Garland', price: 35.00, postage: 3.55, hasPlus: false, category: 'Garlands' },

    // SEASONAL / ORNAMENTS
    { slug: 'santa-sheep', title: 'Santa Sheep Christmas Ornament', price: 26.00, postage: 3.55, hasPlus: false, category: 'Seasonal' },
    { slug: 'xmas-pudding', title: 'Christmas Pudding Tree Decoration', price: 6.00, postage: 3.55, hasPlus: false, category: 'Seasonal' },
    { slug: 'seashell', title: 'Sparkling Seashell Coastal Ornament', price: 10.00, postage: 3.55, hasPlus: false, category: 'Seasonal' },
    { slug: 'boho-felt-star', title: 'Boho Felt Star Decoration', price: 6.00, postage: 3.55, hasPlus: true, category: 'Seasonal' },

    // ANIMALS
    { slug: 'mouse-strawberry', title: 'White Mouse with Strawberry', price: 26.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'custom-pet-sculpture', title: 'Custom Needle Felted Pet Sculpture', price: 35.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'peter-rabbit-carrot', title: 'Peter Rabbit with Carrot', price: 35.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'goose-bonnet', title: 'White Goose in Pink Bonnet', price: 25.00, postage: 3.55, hasPlus: true, category: 'Animals' },
    { slug: 'sheep-wensleydale', title: 'Wensleydale Curls Sheep Ornament', price: 26.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'rabbit-heart', title: 'Rabbit with Heart Figurine', price: 26.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'sheep-valentine', title: 'Valentine’s Sheep Ornament', price: 26.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'mini-cats', title: 'Custom Mini Wool Cats', price: 26.00, postage: 3.55, hasPlus: false, category: 'Animals' },
    { slug: 'highland-cow', title: 'Highland Cow Farmhouse Ornament', price: 23.00, postage: 3.55, hasPlus: false, category: 'Animals' },

    // MOBILES
    { slug: 'mobile-strawberry-goose', title: 'Strawberry Goose Baby Mobile', price: 110.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-custom-pet', title: 'Custom Pet Baby Mobile', price: 115.00, postage: 3.55, hasPlus: true, category: 'Mobiles' },
    { slug: 'mobile-strawberry-mouse', title: 'Strawberry Mouse Baby Mobile', price: 110.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-peter-rabbit', title: 'Peter Rabbit Baby Mobile', price: 130.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-cow-sheep-pink', title: 'Cow & Sheep Pink Floral Mobile', price: 135.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-lion-balloon', title: 'Felt Lion Hot Air Balloon Mobile', price: 105.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-lamb-storytime', title: 'Wool Lamb Storytime Mobile', price: 70.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-pooh', title: 'Vintage Winnie the Pooh Mobile', price: 110.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-fishing', title: 'Felted Wool Fishing Lure Mobile', price: 115.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-rainbow-goose', title: 'Rainbow, Goose & Bees Mobile', price: 152.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-pet-italian', title: 'Custom Pet Italian Theme Mobile', price: 140.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-ocean', title: 'Felted Wool Ocean Baby Mobile', price: 140.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-strawberry-mouse-autumn', title: 'Autumn Strawberry Mouse Mobile', price: 110.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-flopsy-balloon', title: 'Beatrix Potter Pink Flopsy Mobile', price: 140.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-pet-portrait', title: 'Custom Pet Portrait Baby Mobile', price: 175.00, postage: 3.55, hasPlus: true, category: 'Mobiles' },
    { slug: 'mobile-woodland', title: 'Personalized Woodland Baby Mobile', price: 180.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-farm-floral', title: 'Floral Farm Animal Baby Mobile', price: 150.00, postage: 3.55, hasPlus: false, category: 'Mobiles' },
    { slug: 'mobile-floral-pink', title: 'Floral Pink Baby Mobile', price: 73.00, postage: 3.55, hasPlus: true, category: 'Mobiles' },
    { slug: 'mobile-lamb-lilac', title: 'Wool Lamb Lilac Celestial Mobile', price: 70.00, postage: 3.55, hasPlus: false, category: 'Mobiles' }
];