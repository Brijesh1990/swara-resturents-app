/**
 * PraRoz Culinary Database
 * Structured recipes with scalable ingredient amounts, masterclasses, and kitchen skills.
 */
window.PRAROZ_DATA = {
    categories: [
        {
            id: "dessert",
            name: "Dessert",
            page: "dessert.html",
            image: "images/cat-dessert.jpg",
            tagline: "Velvety chocolates, blistered tarts, and warm artisan bakes.",
            count: "6 Signature Recipes"
        },
        {
            id: "appetizer",
            name: "Appetizer",
            page: "appetizer.html",
            image: "images/cat-appetizer.jpg",
            tagline: "Crispy small plates, herb dips, and shareable starters.",
            count: "6 Signature Recipes"
        },
        {
            id: "pasta",
            name: "Pasta",
            page: "pasta.html",
            image: "images/cat-pasta.jpg",
            tagline: "Silky emulsions, hand-rolled ribbons, and slow-simmered ragùs.",
            count: "6 Signature Recipes"
        },
        {
            id: "salad",
            name: "Salad",
            page: "salad.html",
            image: "images/cat-salad.jpg",
            tagline: "Crisp harvest greens, creamy cheeses, and bright vinaigrettes.",
            count: "6 Signature Recipes"
        },
        {
            id: "burger",
            name: "Burger",
            page: "burger.html",
            image: "images/cat-burger.jpg",
            tagline: "Lacy seared patties, toasted brioche buns, and house sauces.",
            count: "6 Signature Recipes"
        },
        {
            id: "pizza",
            name: "Pizza",
            page: "pizza.html",
            image: "images/cat-pizza.jpg",
            tagline: "Blistered Neapolitan crusts, fresh mozzarella, and pan classics.",
            count: "6 Signature Recipes"
        },
        {
            id: "more",
            name: "More Recipes",
            page: "more-recipes.html",
            image: "images/cat-more.jpg",
            tagline: "Craft coffee, global bowls, brunch skillets, and comfort classics.",
            count: "6 Bonus Recipes"
        }
    ],

    recipes: [
        // ======================== DESSERT (6) ========================
        {
            id: "dessert-lava-cake",
            title: "Molten Dark Chocolate Lava Cake",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["chocolate", "baked", "quick"],
            prepTime: "12 mins",
            cookTime: "11 mins",
            totalMinutes: 23,
            servings: 4,
            difficulty: "Easy",
            calories: "440 kcal",
            rating: "4.9",
            badge: "Chef Pick",
            featured: true,
            image: "images/cat-dessert.jpg",
            summary: "Rich 70% dark chocolate sponge with an irresistibly warm, flowing ganache center served alongside fresh raspberries.",
            ingredients: [
                { amount: 170, unit: "g", item: "70% dark bittersweet chocolate, finely chopped" },
                { amount: 115, unit: "g", item: "unsalted butter, cubed (plus extra for ramekins)" },
                { amount: 2, unit: "whole", item: "large eggs at room temperature" },
                { amount: 2, unit: "whole", item: "large egg yolks" },
                { amount: 65, unit: "g", item: "granulated sugar" },
                { amount: 30, unit: "g", item: "all-purpose flour, sifted" },
                { amount: 0.25, unit: "tsp", item: "espresso powder & pinch of flaky sea salt" }
            ],
            steps: [
                "Preheat oven to 220°C (425°F). Butter four 6-oz ramekins thoroughly and dust lightly with cocoa powder.",
                "Melt chopped chocolate and butter together over a gentle double boiler until glossy; let cool for 3 minutes.",
                "Whisk whole eggs, egg yolks, sugar, and espresso powder until pale and thick ribbons form.",
                "Fold melted chocolate into egg mixture, then gently fold in sifted flour and salt until just combined.",
                "Bake 10–11 minutes until edges are firm and centers still jiggle softly. Rest 1 minute, invert onto plates, and serve immediately."
            ],
            chefTip: "Chill filled ramekins up to 24 hours ahead and add just 1–2 extra minutes when baking straight from the fridge."
        },
        {
            id: "dessert-tiramisu",
            title: "Classic Espresso Mascarpone Tiramisu",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["no-bake", "chocolate"],
            prepTime: "25 mins",
            cookTime: "0 mins",
            totalMinutes: 25,
            servings: 6,
            difficulty: "Easy",
            calories: "390 kcal",
            rating: "4.9",
            badge: "No-Bake",
            featured: false,
            image: "images/dish-tiramisu.jpg",
            summary: "Airy whipped mascarpone zabaglione layered over espresso-kissed savoiardi biscuits and dusted with Dutch cocoa.",
            ingredients: [
                { amount: 450, unit: "g", item: "chilled mascarpone cheese" },
                { amount: 240, unit: "ml", item: "strong brewed PraRoz espresso, cooled" },
                { amount: 24, unit: "pieces", item: "crisp Italian savoiardi ladyfingers" },
                { amount: 4, unit: "whole", item: "egg yolks, pasteurized" },
                { amount: 90, unit: "g", item: "superfine sugar" },
                { amount: 240, unit: "ml", item: "cold heavy whipping cream" },
                { amount: 2, unit: "tbsp", item: "unsweetened Dutch-process cocoa powder" }
            ],
            steps: [
                "Whisk egg yolks and sugar over a barely simmering water bath until warm and pale (~65°C), then cool completely.",
                "Whip cold heavy cream to medium-stiff peaks; separately whisk mascarpone until smooth and fold both into the yolk cream.",
                "Dip each ladyfinger into cooled espresso for just 1 second per side so they stay structured, not soggy.",
                "Layer soaked biscuits and mascarpone cream evenly in a glass dish, finishing with a smooth cream layer.",
                "Refrigerate at least 6 hours (overnight is best) and dust generously with cocoa powder right before serving."
            ],
            chefTip: "A 1-second dip in room-temperature espresso keeps the biscuits tender with zero pooling liquid at the bottom."
        },
        {
            id: "dessert-creme-brulee",
            title: "Madagascar Vanilla Bean Crème Brûlée",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["baked"],
            prepTime: "15 mins",
            cookTime: "38 mins",
            totalMinutes: 53,
            servings: 4,
            difficulty: "Medium",
            calories: "410 kcal",
            rating: "4.8",
            badge: "Classic",
            featured: false,
            image: "images/cat-dessert.jpg",
            summary: "Silky baked vanilla custard crowned with a paper-thin shatteringly crisp caramelized sugar crust.",
            ingredients: [
                { amount: 480, unit: "ml", item: "heavy cream" },
                { amount: 1, unit: "whole", item: "vanilla bean pod, split and scraped" },
                { amount: 5, unit: "whole", item: "large egg yolks" },
                { amount: 75, unit: "g", item: "granulated sugar (plus 4 tbsp for torching)" },
                { amount: 0.25, unit: "tsp", item: "fine sea salt" }
            ],
            steps: [
                "Preheat oven to 160°C (325°F). Steep cream with split vanilla pod and seeds over medium heat until steaming, then rest 15 mins.",
                "Whisk egg yolks, sugar, and salt gently without creating foam, then slowly temper in warm vanilla cream.",
                "Strain custard into shallow ramekins placed inside a deep baking pan; pour hot water halfway up the sides.",
                "Bake 35–38 minutes until edges set and center wobbles like gelatin. Cool and chill 4 hours.",
                "Sprinkle an even thin layer of sugar over chilled tops and caramelize with a kitchen torch until amber glass forms."
            ],
            chefTip: "Straining the custard through a fine-mesh sieve removes bubbles and ensures mirror-smooth texture."
        },
        {
            id: "dessert-berry-tart",
            title: "Fresh Berry & Lemon Mascarpone Tart",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["baked", "quick"],
            prepTime: "20 mins",
            cookTime: "18 mins",
            totalMinutes: 38,
            servings: 8,
            difficulty: "Medium",
            calories: "320 kcal",
            rating: "4.8",
            badge: "Seasonal",
            featured: false,
            image: "images/cat-dessert.jpg",
            summary: "Buttery almond shortcrust filled with zesty lemon mascarpone cream and jewel-toned raspberries and blueberries.",
            ingredients: [
                { amount: 220, unit: "g", item: "all-purpose flour" },
                { amount: 125, unit: "g", item: "cold unsalted butter, cubed" },
                { amount: 55, unit: "g", item: "powdered sugar" },
                { amount: 250, unit: "g", item: "mascarpone + 120 ml heavy cream" },
                { amount: 1, unit: "whole", item: "lemon, finely zested & juiced" },
                { amount: 300, unit: "g", item: "assorted fresh berries & mint leaves" }
            ],
            steps: [
                "Pulse flour, powdered sugar, salt, and cold butter until sandy; press evenly into a fluted 9-inch tart pan and chill 20 mins.",
                "Dock crust with a fork, line with parchment and pie weights, and bake at 190°C (375°F) for 18 minutes until golden.",
                "Whip mascarpone, heavy cream, 2 tbsp powdered sugar, and fresh lemon zest until silky and pipeable.",
                "Spread chilled lemon cream into the cooled tart shell and arrange berries in concentric rings.",
                "Brush berries lightly with warmed apricot jam for an instant bakery sheen."
            ],
            chefTip: "Wait until the tart shell is 100% cool before adding the mascarpone cream so it stays crisp."
        },
        {
            id: "dessert-brown-butter-cookies",
            title: "Salted Brown Butter Chocolate Chunk Cookies",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["chocolate", "baked", "quick"],
            prepTime: "15 mins",
            cookTime: "11 mins",
            totalMinutes: 26,
            servings: 12,
            difficulty: "Easy",
            calories: "265 kcal",
            rating: "4.9",
            badge: "Under 30m",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Chewy bakery-style cookies made with toasted nutty brown butter, pools of dark chocolate, and flaky sea salt.",
            ingredients: [
                { amount: 170, unit: "g", item: "unsalted butter, browned and cooled slightly" },
                { amount: 150, unit: "g", item: "packed dark brown sugar" },
                { amount: 80, unit: "g", item: "granulated sugar" },
                { amount: 1, unit: "whole", item: "large egg + 1 egg yolk" },
                { amount: 225, unit: "g", item: "all-purpose flour + 0.5 tsp baking soda" },
                { amount: 200, unit: "g", item: "chopped bittersweet chocolate chunks" }
            ],
            steps: [
                "Brown butter in a light-colored skillet until toasted milk solids smell nutty and turn amber; cool 10 minutes.",
                "Whisk brown butter with both sugars, then beat in egg, extra yolk, and vanilla until glossy.",
                "Fold in flour, baking soda, and salt, followed by hand-chopped chocolate shards for layered pockets.",
                "Scoop onto parchment-lined trays and bake at 175°C (350°F) for 10–11 minutes until edges are golden.",
                "Tap the pan once on the counter for crinkled tops and sprinkle with flaky sea salt."
            ],
            chefTip: "Hand-chopping chocolate bars creates delicate chocolate ribbons and large melted pools that chips cannot match."
        },
        {
            id: "dessert-apple-crisp",
            title: "Spiced Caramel Skillet Apple Crisp",
            category: "dessert",
            categoryLabel: "Dessert",
            filterTags: ["baked"],
            prepTime: "15 mins",
            cookTime: "35 mins",
            totalMinutes: 50,
            servings: 6,
            difficulty: "Easy",
            calories: "345 kcal",
            rating: "4.7",
            badge: "Comfort",
            featured: false,
            image: "images/cat-dessert.jpg",
            summary: "Tender cinnamon-cardamom apples bubbling beneath an oat-pecan streusel topping in a cast-iron skillet.",
            ingredients: [
                { amount: 6, unit: "whole", item: "Honeycrisp or Granny Smith apples, sliced" },
                { amount: 100, unit: "g", item: "old-fashioned rolled oats" },
                { amount: 90, unit: "g", item: "all-purpose flour" },
                { amount: 110, unit: "g", item: "light brown sugar" },
                { amount: 115, unit: "g", item: "cold butter, diced" },
                { amount: 60, unit: "g", item: "chopped toasted pecans & 1.5 tsp cinnamon" }
            ],
            steps: [
                "Toss sliced apples with lemon juice, brown sugar, cinnamon, cardamom, and 1 tbsp flour inside a 10-inch skillet.",
                "Rub cold butter into oats, flour, brown sugar, pecans, and pinch of salt until coarse clumps form.",
                "Scatter oat streusel generously over the apples without packing it down.",
                "Bake at 190°C (375°F) for 35 minutes until fruit bubbles thickly and topping is deep golden.",
                "Cool 10 minutes before spooning warm crisp with vanilla bean ice cream."
            ],
            chefTip: "Mix tart Granny Smith with sweet Honeycrisp apples for balanced structure and bright flavor."
        },

        // ======================== APPETIZER (6) ========================
        {
            id: "app-heirloom-bruschetta",
            title: "Heirloom Tomato & Roasted Garlic Bruschetta",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["vegetarian", "party", "quick"],
            prepTime: "15 mins",
            cookTime: "6 mins",
            totalMinutes: 21,
            servings: 6,
            difficulty: "Easy",
            calories: "190 kcal",
            rating: "4.9",
            badge: "Vegetarian",
            featured: true,
            image: "images/cat-appetizer.jpg",
            summary: "Charred country sourdough rubbed with sweet garlic and piled high with basil-marinated heirloom tomatoes.",
            ingredients: [
                { amount: 1, unit: "loaf", item: "artisan sourdough baguette, sliced diagonally" },
                { amount: 450, unit: "g", item: "mixed heirloom cherry tomatoes, diced" },
                { amount: 2, unit: "cloves", item: "fresh garlic, peeled" },
                { amount: 0.5, unit: "cup", item: "fresh basil leaves, chiffonade" },
                { amount: 3, unit: "tbsp", item: "extra-virgin olive oil + 1 tbsp aged balsamic" }
            ],
            steps: [
                "Brush sourdough slices with olive oil and toast under a broiler or grill pan until crisp and golden.",
                "Immediately rub the warm toasted bread surfaces gently with a cut raw garlic clove.",
                "Toss diced tomatoes with olive oil, sea salt, cracked pepper, and fresh basil ribbons.",
                "Let tomatoes drain excess juice for 5 minutes so the bread stays crisp.",
                "Spoon tomatoes onto toast and finish with a drizzle of syrupy aged balsamic."
            ],
            chefTip: "Salting tomatoes 5 minutes early pulls out watery excess while concentrating their sweetness."
        },
        {
            id: "app-saffron-arancini",
            title: "Crispy Saffron & Mozzarella Arancini",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["crispy", "vegetarian", "party"],
            prepTime: "25 mins",
            cookTime: "15 mins",
            totalMinutes: 40,
            servings: 8,
            difficulty: "Medium",
            calories: "290 kcal",
            rating: "4.8",
            badge: "Crowd Pleaser",
            featured: false,
            image: "images/cat-appetizer.jpg",
            summary: "Golden Sicilian risotto spheres stuffed with melting mozzarella centers and served with warm marinara.",
            ingredients: [
                { amount: 450, unit: "g", item: "chilled saffron parmesan risotto" },
                { amount: 120, unit: "g", item: "low-moisture mozzarella cubes" },
                { amount: 120, unit: "g", item: "panko & Italian breadcrumbs mixed" },
                { amount: 2, unit: "whole", item: "large eggs, beaten" },
                { amount: 60, unit: "g", item: "all-purpose flour for dredging" }
            ],
            steps: [
                "Scoop chilled risotto into damp palms, press a cube of mozzarella into the center, and roll into tight 2-inch balls.",
                "Coat each ball first in seasoned flour, dip in beaten egg, and roll evenly in fine panko crumbs.",
                "Chill coated arancini 15 minutes to set the crust cleanly.",
                "Fry in 180°C (350°F) neutral oil for 3–4 minutes until deep golden brown and crisp.",
                "Drain on a wire rack, season with flaky salt, and garnish with fresh thyme."
            ],
            chefTip: "Leftover cold risotto actually makes the best arancini because the starches firm up naturally."
        },
        {
            id: "app-whipped-ricotta",
            title: "Whipped Lemon Ricotta & Hot Honey Dip",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["dips", "vegetarian", "quick"],
            prepTime: "10 mins",
            cookTime: "0 mins",
            totalMinutes: 10,
            servings: 6,
            difficulty: "Easy",
            calories: "215 kcal",
            rating: "4.9",
            badge: "10-Min Prep",
            featured: false,
            image: "images/cat-appetizer.jpg",
            summary: "Cloud-like whipped whole-milk ricotta drizzled with peppery olive oil, fresh thyme, and chili-infused honey.",
            ingredients: [
                { amount: 425, unit: "g", item: "whole-milk ricotta, well drained" },
                { amount: 2, unit: "tbsp", item: "extra-virgin olive oil" },
                { amount: 1, unit: "whole", item: "lemon, zest only" },
                { amount: 2, unit: "tbsp", item: "hot honey or wildflower honey" },
                { amount: 1, unit: "tsp", item: "fresh thyme leaves & cracked black pepper" }
            ],
            steps: [
                "Add ricotta, olive oil, lemon zest, and a pinch of kosher salt to a food processor.",
                "Whip for 60–90 seconds, scraping down sides, until velvety and completely smooth.",
                "Swoosh onto a shallow stoneware bowl using the back of a spoon.",
                "Drizzle generously with olive oil and warm honey, scatter fresh thyme and flaky pepper.",
                "Serve immediately with warm grilled sourdough or blistered flatbread."
            ],
            chefTip: "Drain watery ricotta in cheesecloth for 20 minutes beforehand for ultra-lush dip consistency."
        },
        {
            id: "app-herb-calamari",
            title: "Crispy Lemon-Herb Calamari & Garlic Aioli",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["crispy", "party"],
            prepTime: "15 mins",
            cookTime: "8 mins",
            totalMinutes: 23,
            servings: 4,
            difficulty: "Medium",
            calories: "310 kcal",
            rating: "4.8",
            badge: "Crispy",
            featured: false,
            image: "images/cat-appetizer.jpg",
            summary: "Lightly cornstarch-dusted squid rings flash-fried crisp with fried parsley and bright roasted lemon aioli.",
            ingredients: [
                { amount: 450, unit: "g", item: "cleaned squid tubes & tentacles, sliced" },
                { amount: 120, unit: "ml", item: "cold buttermilk" },
                { amount: 90, unit: "g", item: "all-purpose flour + 40 g cornstarch" },
                { amount: 120, unit: "g", item: "mayonnaise + 1 grated garlic clove" },
                { amount: 1, unit: "whole", item: "lemon, halved & seeded" }
            ],
            steps: [
                "Soak squid in cold buttermilk for 15 minutes to tenderize, then whisk flour, cornstarch, paprika, and salt.",
                "Toss drained squid in seasoned flour coating and shake off any excess.",
                "Flash-fry in batches at 190°C (375°F) for 2 minutes until pale gold and crisp.",
                "Mix mayo, grated garlic, lemon juice, and chopped parsley for quick aioli.",
                "Serve piping hot with charred lemon wedges."
            ],
            chefTip: "Never fry calamari past 2.5 minutes—hot oil and quick batches keep it tender."
        },
        {
            id: "app-halloumi-skewers",
            title: "Charred Halloumi & Pomegranate Skewers",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["vegetarian", "quick"],
            prepTime: "12 mins",
            cookTime: "6 mins",
            totalMinutes: 18,
            servings: 4,
            difficulty: "Easy",
            calories: "245 kcal",
            rating: "4.7",
            badge: "Under 20m",
            featured: false,
            image: "images/cat-salad.jpg",
            summary: "Salty caramelized Cypriot cheese cubes kissed with oregano, lemon, and ruby pomegranate jewels.",
            ingredients: [
                { amount: 250, unit: "g", item: "halloumi cheese, cut into 1-inch cubes" },
                { amount: 2, unit: "tbsp", item: "olive oil + 1 tsp dried Greek oregano" },
                { amount: 60, unit: "g", item: "pomegranate arils" },
                { amount: 2, unit: "tbsp", item: "pomegranate molasses or balsamic glaze" }
            ],
            steps: [
                "Thread halloumi cubes onto soaked wooden or metal skewers and brush with oregano-infused olive oil.",
                "Sear over high grill or cast-iron pan for 2 minutes per side until dark golden grill marks appear.",
                "Transfer onto a warm platter and drizzle with tangy pomegranate molasses.",
                "Scatter pomegranate arils and torn mint leaves on top and serve hot."
            ],
            chefTip: "Halloumi tastes best piping hot off the skillet before it cools and firms up."
        },
        {
            id: "app-garlic-sliders",
            title: "Herb-Butter Pull-Apart Garlic Knots",
            category: "appetizer",
            categoryLabel: "Appetizer",
            filterTags: ["vegetarian", "party"],
            prepTime: "15 mins",
            cookTime: "18 mins",
            totalMinutes: 33,
            servings: 8,
            difficulty: "Easy",
            calories: "260 kcal",
            rating: "4.9",
            badge: "Party Favorite",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Pillowy oven-baked bread knots drenched in roasted garlic parsley butter and grated Parmigiano-Reggiano.",
            ingredients: [
                { amount: 450, unit: "g", item: "fresh pizza or bread dough" },
                { amount: 70, unit: "g", item: "unsalted butter, melted" },
                { amount: 4, unit: "cloves", item: "garlic, finely minced" },
                { amount: 45, unit: "g", item: "finely grated Parmigiano-Reggiano" },
                { amount: 2, unit: "tbsp", item: "fresh flat-leaf parsley, chopped" }
            ],
            steps: [
                "Roll dough into 8-inch ropes, tie into loose knots, and proof on a parchment tray for 20 minutes.",
                "Bake at 200°C (400°F) for 16–18 minutes until puffed and light golden.",
                "Gently warm melted butter with minced garlic for 60 seconds without browning.",
                "Toss warm knots immediately with garlic butter, parsley, and parmesan.",
                "Serve alongside warm crushed tomato marinara dip."
            ],
            chefTip: "Gently simmering the garlic in butter removes harsh raw bite while keeping vibrant aroma."
        },

        // ======================== PASTA (6) ========================
        {
            id: "pasta-saffron-tagliatelle",
            title: "Creamy Saffron & Parmesan Tagliatelle",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["creamy", "quick"],
            prepTime: "10 mins",
            cookTime: "15 mins",
            totalMinutes: 25,
            servings: 4,
            difficulty: "Easy",
            calories: "540 kcal",
            rating: "4.9",
            badge: "Signature",
            featured: true,
            image: "images/cat-pasta.jpg",
            summary: "Silky ribbon pasta glossed in golden saffron-infused cream, aged Parmigiano, blistered cherry tomatoes, and fresh basil.",
            ingredients: [
                { amount: 400, unit: "g", item: "fresh egg tagliatelle pasta" },
                { amount: 1, unit: "pinch", item: "saffron threads steeped in 60 ml warm water" },
                { amount: 180, unit: "ml", item: "heavy cream" },
                { amount: 90, unit: "g", item: "aged Parmigiano-Reggiano, finely grated" },
                { amount: 200, unit: "g", item: "sweet cherry tomatoes, blistered" },
                { amount: 30, unit: "g", item: "unsalted butter & fresh basil" }
            ],
            steps: [
                "Bloom saffron threads in 4 tbsp warm water for 10 minutes to release deep color and floral aroma.",
                "Blister cherry tomatoes in olive oil and butter in a wide sauté pan until skins burst gently.",
                "Add saffron infusion and heavy cream; simmer 3 minutes until slightly reduced.",
                "Boil tagliatelle in well-salted water until al dente, transferring straight into the pan with 1/3 cup pasta water.",
                "Remove from heat, toss vigorously with grated Parmigiano until velvety, and crown with basil and cracked pepper."
            ],
            chefTip: "Tossing parmesan off-heat with starchy pasta water creates a glossy sauce that never clumps."
        },
        {
            id: "pasta-cacio-e-pepe",
            title: "Authentic Roman Cacio e Pepe",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["creamy", "quick"],
            prepTime: "5 mins",
            cookTime: "15 mins",
            totalMinutes: 20,
            servings: 2,
            difficulty: "Medium",
            calories: "520 kcal",
            rating: "4.9",
            badge: "Under 20m",
            featured: false,
            image: "images/cat-pasta.jpg",
            summary: "Just four humble pantry ingredients transformed into a silky peppery Pecorino Romano emulsion clinging to thick tonnarelli.",
            ingredients: [
                { amount: 250, unit: "g", item: "bronze-die spaghetti or tonnarelli" },
                { amount: 120, unit: "g", item: "finely grated Pecorino Romano DOP" },
                { amount: 2, unit: "tsp", item: "whole black peppercorns, coarsely cracked" },
                { amount: 1, unit: "tbsp", item: "extra-virgin olive oil" }
            ],
            steps: [
                "Boil pasta in slightly less water than usual to concentrate starch.",
                "Toast cracked black pepper in a dry skillet until aromatic (60 sec), then add a ladle of pasta water.",
                "In a bowl, whisk Pecorino with warm (not boiling) pasta water into a smooth paste.",
                "Transfer al dente pasta into the pepper skillet and cool slightly off-heat.",
                "Fold in Pecorino paste steadily while tossing until creamy satin glaze forms."
            ],
            chefTip: "Letting the skillet cool below 70°C before adding Pecorino guarantees a silky sauce instead of stringy cheese."
        },
        {
            id: "pasta-vodka-rigatoni",
            title: "Spicy Roasted Garlic Alla Vodka Rigatoni",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["creamy", "red-sauce"],
            prepTime: "10 mins",
            cookTime: "22 mins",
            totalMinutes: 32,
            servings: 4,
            difficulty: "Easy",
            calories: "560 kcal",
            rating: "4.9",
            badge: "Fan Favorite",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Caramelized tomato paste, Calabrian chili heat, shallots, and heavy cream hugging ridged rigatoni tubes.",
            ingredients: [
                { amount: 450, unit: "g", item: "bronze-extruded rigatoni" },
                { amount: 140, unit: "g", item: "double-concentrated tomato paste" },
                { amount: 2, unit: "whole", item: "shallots + 3 garlic cloves, minced" },
                { amount: 180, unit: "ml", item: "heavy cream" },
                { amount: 1, unit: "tsp", item: "Calabrian chili paste or red pepper flakes" },
                { amount: 60, unit: "g", item: "Parmigiano-Reggiano + fresh basil" }
            ],
            steps: [
                "Sauté shallots and garlic slowly in olive oil until translucent and sweet.",
                "Add tomato paste and chili flakes; caramelize for 4–5 minutes until brick-red and deeply fragrant.",
                "Deglaze with splash of pasta water or cooking vodka, simmer 2 minutes, then stir in heavy cream.",
                "Fold in al dente rigatoni with starchy cooking water until every ridge is coated.",
                "Finish with butter, Parmigiano, and torn fresh basil."
            ],
            chefTip: "Cooking the tomato paste until darkened unlocks deep umami sweetness."
        },
        {
            id: "pasta-tuscan-bolognese",
            title: "Slow-Simmered Tuscan Beef Ragù Pappardelle",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["red-sauce"],
            prepTime: "20 mins",
            cookTime: "90 mins",
            totalMinutes: 110,
            servings: 6,
            difficulty: "Medium",
            calories: "610 kcal",
            rating: "4.9",
            badge: "Sunday Classic",
            featured: false,
            image: "images/dish-bolognese.jpg",
            summary: "Velvety meat ragù braised gently with aromatic soffritto, crushed San Marzano tomatoes, and whole milk over wide pasta ribbons.",
            ingredients: [
                { amount: 500, unit: "g", item: "egg pappardelle pasta" },
                { amount: 680, unit: "g", item: "ground beef & pork blend" },
                { amount: 1, unit: "cup", item: "finely diced onion, carrot & celery soffritto" },
                { amount: 400, unit: "g", item: "crushed San Marzano tomatoes" },
                { amount: 180, unit: "ml", item: "whole milk + 240 ml beef stock" }
            ],
            steps: [
                "Sweat diced onion, carrot, and celery in olive oil and butter until golden and sweet.",
                "Brown ground meats thoroughly, breaking up finely, then stir in tomato paste and crushed tomatoes.",
                "Add stock and simmer gently partially covered for 75 minutes, stirring occasionally.",
                "Stir in warm milk during the final 15 minutes to tenderize and balance acidity.",
                "Toss with pappardelle and top with freshly grated Parmigiano."
            ],
            chefTip: "Adding whole milk toward the end gives Bolognese its signature mellow richness."
        },
        {
            id: "pasta-lemon-ravioli",
            title: "Brown Butter Sage & Spinach Ricotta Ravioli",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["creamy", "quick"],
            prepTime: "10 mins",
            cookTime: "8 mins",
            totalMinutes: 18,
            servings: 4,
            difficulty: "Easy",
            calories: "465 kcal",
            rating: "4.8",
            badge: "Under 20m",
            featured: false,
            image: "images/cat-pasta.jpg",
            summary: "Tender ricotta-filled ravioli bathed in crispy fried sage leaves, hazelnut brown butter, and bright lemon zest.",
            ingredients: [
                { amount: 500, unit: "g", item: "fresh spinach & ricotta ravioli" },
                { amount: 85, unit: "g", item: "unsalted butter" },
                { amount: 14, unit: "leaves", item: "fresh sage leaves" },
                { amount: 1, unit: "whole", item: "lemon, zest & 1 tbsp juice" },
                { amount: 45, unit: "g", item: "toasted hazelnuts or pine nuts, crushed" }
            ],
            steps: [
                "Melt butter in a large skillet over medium heat until foaming; add sage leaves and swirl until butter browns and smells nutty.",
                "Squeeze fresh lemon juice directly into the browned butter to stop cooking and add brightness.",
                "Boil fresh ravioli gently for 3–4 minutes until floating.",
                "Transfer ravioli into the sage brown butter with a splash of pasta water.",
                "Plate immediately topped with crispy sage leaves, lemon zest, and toasted nuts."
            ],
            chefTip: "Use a gentle simmer rather than a rolling boil so delicate stuffed ravioli never burst."
        },
        {
            id: "pasta-pesto-linguine",
            title: "Sun-Dried Tomato & Basil Pesto Linguine",
            category: "pasta",
            categoryLabel: "Pasta",
            filterTags: ["quick", "red-sauce"],
            prepTime: "10 mins",
            cookTime: "12 mins",
            totalMinutes: 22,
            servings: 4,
            difficulty: "Easy",
            calories: "495 kcal",
            rating: "4.8",
            badge: "Weeknight Win",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Vibrant blender pesto combining sweet sun-dried tomatoes, fresh basil, toasted almonds, and extra-virgin olive oil.",
            ingredients: [
                { amount: 400, unit: "g", item: "linguine or spaghetti" },
                { amount: 100, unit: "g", item: "oil-packed sun-dried tomatoes" },
                { amount: 40, unit: "g", item: "fresh sweet basil leaves" },
                { amount: 45, unit: "g", item: "toasted almonds or pine nuts" },
                { amount: 60, unit: "g", item: "Parmigiano-Reggiano + 60 ml olive oil" }
            ],
            steps: [
                "Pulse sun-dried tomatoes, basil, nuts, garlic, and cheese in a food processor while streaming olive oil.",
                "Cook linguine in salted water until al dente, reserving 1/2 cup starchy pasta water.",
                "Toss warm drained linguine with red pesto in a warm serving bowl, loosening with pasta water.",
                "Garnish with shaved parmesan and fresh basil sprigs."
            ],
            chefTip: "Warming pesto gently in a bowl rather than a hot skillet keeps basil bright and emerald green."
        },

        // ======================== SALAD (6) ========================
        {
            id: "salad-burrata-peach",
            title: "Burrata, Charred Peach & Pistachio Harvest Salad",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["15-min", "vegetarian"],
            prepTime: "12 mins",
            cookTime: "4 mins",
            totalMinutes: 16,
            servings: 4,
            difficulty: "Easy",
            calories: "340 kcal",
            rating: "4.9",
            badge: "Chef Pick",
            featured: true,
            image: "images/cat-salad.jpg",
            summary: "Creamy torn burrata cradled in peppery wild arugula with grill-charred peaches, roasted pistachios, and pomegranate.",
            ingredients: [
                { amount: 250, unit: "g", item: "fresh creamy burrata ball" },
                { amount: 3, unit: "whole", item: "ripe yet firm peaches, wedged" },
                { amount: 140, unit: "g", item: "baby wild arugula" },
                { amount: 45, unit: "g", item: "roasted shelled pistachios, chopped" },
                { amount: 50, unit: "g", item: "pomegranate seeds + 2 tbsp balsamic glaze" }
            ],
            steps: [
                "Brush peach wedges lightly with olive oil and char 2 minutes per side on a hot grill pan.",
                "Toss baby arugula with lemon-olive oil vinaigrette and arrange on a wide ceramic platter.",
                "Place room-temperature burrata in the center and tear open gently.",
                "Arrange warm charred peaches around the cheese and scatter pistachios and pomegranate arils.",
                "Finish with aged balsamic glaze and flaky sea salt."
            ],
            chefTip: "Let burrata sit out 20 minutes before serving so its stracciatella interior flows luxuriously."
        },
        {
            id: "salad-crispy-caesar",
            title: "Tuscan Kale & Crispy Chickpea Caesar",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["high-protein", "vegetarian"],
            prepTime: "15 mins",
            cookTime: "18 mins",
            totalMinutes: 33,
            servings: 4,
            difficulty: "Easy",
            calories: "360 kcal",
            rating: "4.8",
            badge: "High Protein",
            featured: false,
            image: "images/dish-caesar.jpg",
            summary: "Massaged Tuscan kale and crisp romaine ribbons tossed in creamy garlic-lemon dressing with spiced crunchy chickpeas.",
            ingredients: [
                { amount: 1, unit: "bunch", item: "lacinato kale + 1 crisp romaine heart" },
                { amount: 400, unit: "g", item: "cooked chickpeas, patted completely dry" },
                { amount: 60, unit: "g", item: "Parmigiano-Reggiano, shaved" },
                { amount: 80, unit: "g", item: "Greek yogurt + 1 tbsp Dijon mustard" },
                { amount: 1, unit: "whole", item: "lemon, juiced + 1 garlic clove" }
            ],
            steps: [
                "Roast dried chickpeas tossed in olive oil, smoked paprika, and garlic powder at 210°C (415°F) for 18 minutes until crunchy.",
                "Whisk yogurt, lemon juice, Dijon, grated garlic, Worcestershire, olive oil, and parmesan into creamy Caesar dressing.",
                "Strip kale ribs, slice ribbons thinly, and massage briefly with a drizzle of dressing.",
                "Toss with chopped romaine, crispy chickpeas, and generous shaved parmesan."
            ],
            chefTip: "Drying chickpeas completely on a clean towel before roasting is the secret to lasting crunch."
        },
        {
            id: "salad-med-quinoa",
            title: "Mediterranean Quinoa, Cucumber & Feta Bowl",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["high-protein", "15-min", "warm-bowls"],
            prepTime: "15 mins",
            cookTime: "15 mins",
            totalMinutes: 30,
            servings: 4,
            difficulty: "Easy",
            calories: "385 kcal",
            rating: "4.8",
            badge: "Meal Prep",
            featured: false,
            image: "images/cat-salad.jpg",
            summary: "Fluffy tri-color quinoa packed with Persian cucumbers, Kalamata olives, crumbled Greek feta, and oregano dressing.",
            ingredients: [
                { amount: 200, unit: "g", item: "uncooked tri-color quinoa, rinsed" },
                { amount: 2, unit: "whole", item: "Persian cucumbers, diced" },
                { amount: 180, unit: "g", item: "cherry tomatoes, halved" },
                { amount: 110, unit: "g", item: "block Greek feta, crumbled" },
                { amount: 60, unit: "g", item: "pitted Kalamata olives + fresh dill" }
            ],
            steps: [
                "Simmer rinsed quinoa in vegetable broth for 15 minutes, let steam covered 5 minutes, and fluff.",
                "Whisk extra-virgin olive oil, red wine vinegar, lemon juice, dried oregano, and honey.",
                "Combine cooled quinoa with cucumbers, tomatoes, olives, red onion, and fresh herbs.",
                "Toss with vinaigrette and top generously with creamy crumbled feta."
            ],
            chefTip: "Always rinse quinoa under cool water before cooking to remove bitter natural saponins."
        },
        {
            id: "salad-thai-crunch",
            title: "Thai Mango & Sesame Crunch Vegan Salad",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["vegan", "15-min"],
            prepTime: "15 mins",
            cookTime: "0 mins",
            totalMinutes: 15,
            servings: 4,
            difficulty: "Easy",
            calories: "295 kcal",
            rating: "4.9",
            badge: "Vegan 15m",
            featured: false,
            image: "images/cat-salad.jpg",
            summary: "Rainbow shredded cabbage, julienned sweet mango, edamame, mint, and toasted cashews in zesty lime-peanut dressing.",
            ingredients: [
                { amount: 300, unit: "g", item: "finely shredded red & green cabbage" },
                { amount: 1, unit: "whole", item: "ripe mango, julienned" },
                { amount: 150, unit: "g", item: "shelled steamed edamame" },
                { amount: 50, unit: "g", item: "roasted salted cashews, chopped" },
                { amount: 3, unit: "tbsp", item: "creamy peanut butter + 2 tbsp lime juice" }
            ],
            steps: [
                "Whisk peanut butter, lime juice, soy sauce, toasted sesame oil, grated ginger, and warm water until smooth.",
                "Toss shredded cabbages, red bell pepper, edamame, cilantro, and Thai mint in a large bowl.",
                "Drizzle with lime-peanut dressing and toss thoroughly.",
                "Top with sweet mango strips, toasted cashews, and black sesame seeds."
            ],
            chefTip: "Shredding cabbage paper-thin with a mandoline or sharp chef's knife gives restaurant texture."
        },
        {
            id: "salad-roasted-beet",
            title: "Roasted Beet, Whipped Goat Cheese & Walnut Greens",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["warm-bowls", "vegetarian"],
            prepTime: "15 mins",
            cookTime: "35 mins",
            totalMinutes: 50,
            servings: 4,
            difficulty: "Easy",
            calories: "350 kcal",
            rating: "4.7",
            badge: "Bistro Favorite",
            featured: false,
            image: "images/cat-salad.jpg",
            summary: "Ruby oven-roasted beets paired with tangy chèvre, maple-toasted walnuts, and crisp mixed greens in Dijon vinaigrette.",
            ingredients: [
                { amount: 4, unit: "medium", item: "red & golden beets, roasted and wedged" },
                { amount: 120, unit: "g", item: "soft goat cheese (chèvre)" },
                { amount: 60, unit: "g", item: "toasted walnut halves" },
                { amount: 140, unit: "g", item: "spring mix & baby spinach" },
                { amount: 2, unit: "tbsp", item: "apple cider vinegar + 1 tbsp maple syrup" }
            ],
            steps: [
                "Roast foil-wrapped beets at 200°C (400°F) until fork-tender, peel skins easily, and cut into wedges.",
                "Toast walnuts in a dry skillet with a pinch of sea salt and maple drizzle.",
                "Whisk apple cider vinegar, Dijon mustard, olive oil, and thyme.",
                "Layer greens, warm beets, dollops of chèvre, and crunchy walnuts."
            ],
            chefTip: "Keep red and golden beets separate until plating if you want vibrant two-tone color."
        },
        {
            id: "salad-panzanella",
            title: "Tuscan Heirloom Tomato Panzanella",
            category: "salad",
            categoryLabel: "Salad",
            filterTags: ["15-min", "vegan"],
            prepTime: "15 mins",
            cookTime: "8 mins",
            totalMinutes: 23,
            servings: 4,
            difficulty: "Easy",
            calories: "315 kcal",
            rating: "4.8",
            badge: "Summer Classic",
            featured: false,
            image: "images/cat-appetizer.jpg",
            summary: "Golden olive-oil toasted sourdough cubes soaking up sweet tomato juices, shallots, capers, and fresh garden basil.",
            ingredients: [
                { amount: 250, unit: "g", item: "day-old crusty sourdough, 1-inch cubes" },
                { amount: 550, unit: "g", item: "ripe heirloom tomatoes, chunked" },
                { amount: 1, unit: "whole", item: "English cucumber, quartered" },
                { amount: 2, unit: "tbsp", item: "drained capers + sliced shallots" },
                { amount: 4, unit: "tbsp", item: "olive oil + 2 tbsp red wine vinegar" }
            ],
            steps: [
                "Toast sourdough cubes tossed with 2 tbsp olive oil at 190°C (375°F) for 8–10 minutes until crisp outside.",
                "Salt chopped tomatoes in a colander over a bowl for 10 minutes to catch flavorful tomato nectar.",
                "Whisk caught tomato juice with red wine vinegar, Dijon, and olive oil.",
                "Toss toasted bread, tomatoes, cucumber, shallots, capers, and basil; rest 10 mins before serving."
            ],
            chefTip: "Using the salted tomato runoff directly in the vinaigrette infuses every crouton with flavor."
        },

        // ======================== BURGER (6) ========================
        {
            id: "burger-double-smash",
            title: "Double Smashed Brioche Cheeseburger",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["beef", "gourmet"],
            prepTime: "12 mins",
            cookTime: "8 mins",
            totalMinutes: 20,
            servings: 4,
            difficulty: "Easy",
            calories: "680 kcal",
            rating: "5.0",
            badge: "Top Rated",
            featured: true,
            image: "images/cat-burger.jpg",
            summary: "Ultra-lacy caramelized beef patties melted under aged cheddar with jammy onions and smoky PraRoz burger sauce on brioche.",
            ingredients: [
                { amount: 680, unit: "g", item: "80/20 chuck ground beef, 8 loose balls" },
                { amount: 8, unit: "slices", item: "sharp aged cheddar or American cheese" },
                { amount: 4, unit: "whole", item: "sesame brioche buns, butter-toasted" },
                { amount: 1, unit: "large", item: "sweet yellow onion, caramelized" },
                { amount: 80, unit: "g", item: "mayo, ketchup, pickle relish & smoked paprika sauce" }
            ],
            steps: [
                "Toast buttered brioche buns on a hot griddle until golden; keep warm.",
                "Heat a cast-iron skillet screaming hot. Place cold beef balls onto dry skillet and smash paper-thin with a spatula.",
                "Season generously with kosher salt and black pepper; cook 90 seconds until deeply browned lacy edges form.",
                "Flip patties, immediately lay cheese slices on top, and cook 45 seconds until molten.",
                "Stack double patties onto sauced brioche buns with caramelized onions and crisp green leaf lettuce."
            ],
            chefTip: "Keep patties completely cold until they hit the screaming-hot dry cast-iron pan for maximum crust."
        },
        {
            id: "burger-hot-honey-chicken",
            title: "Buttermilk Hot Honey Crispy Chicken Burger",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["chicken", "gourmet"],
            prepTime: "20 mins",
            cookTime: "10 mins",
            totalMinutes: 30,
            servings: 4,
            difficulty: "Medium",
            calories: "620 kcal",
            rating: "4.9",
            badge: "Crispy Hit",
            featured: false,
            image: "images/dish-chicken-burger.jpg",
            summary: "Juicy brined chicken thighs fried shattered-crisp, lacquered in chili hot honey, and balanced with cool dill slaw.",
            ingredients: [
                { amount: 4, unit: "whole", item: "boneless skinless chicken thighs" },
                { amount: 240, unit: "ml", item: "buttermilk + 1 tbsp pickle brine" },
                { amount: 180, unit: "g", item: "seasoned flour + 40 g cornstarch" },
                { amount: 60, unit: "ml", item: "warm honey whisked with chili flakes" },
                { amount: 4, unit: "whole", item: "toasted potato or brioche buns + pickles" }
            ],
            steps: [
                "Marinate chicken thighs in buttermilk, pickle brine, and garlic powder for at least 30 minutes.",
                "Dredge thoroughly in flour-cornstarch mix, dribbling 2 tbsp buttermilk into the flour for craggy crispy bits.",
                "Fry at 175°C (350°F) for 5–6 minutes until golden brown and 74°C internal temperature.",
                "Brush hot crispy chicken with chili hot honey and assemble over slaw and dill pickles."
            ],
            chefTip: "Drizzling a spoonful of buttermilk into the dry flour creates irresistible crunchy flakes."
        },
        {
            id: "burger-truffle-swiss",
            title: "Truffle Wild Mushroom & Swiss Melt",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["beef", "gourmet"],
            prepTime: "15 mins",
            cookTime: "14 mins",
            totalMinutes: 29,
            servings: 4,
            difficulty: "Medium",
            calories: "650 kcal",
            rating: "4.8",
            badge: "Gourmet",
            featured: false,
            image: "images/cat-burger.jpg",
            summary: "Juicy seared beef topped with thyme-roasted cremini mushrooms, nutty melted Gruyère Swiss, and roasted garlic aioli.",
            ingredients: [
                { amount: 680, unit: "g", item: "ground chuck beef, 4 thick patties" },
                { amount: 250, unit: "g", item: "sliced cremini & shiitake mushrooms" },
                { amount: 4, unit: "slices", item: "Swiss or Gruyère cheese" },
                { amount: 1, unit: "tsp", item: "white truffle oil + fresh thyme" },
                { amount: 4, unit: "whole", item: "toasted brioche buns" }
            ],
            steps: [
                "Sauté mushrooms in butter and thyme over high heat until moisture evaporates and edges caramelize; drizzle truffle oil off-heat.",
                "Season beef patties deeply and sear 3.5 minutes per side for juicy medium.",
                "Top patties with Gruyère cheese and cover 30 seconds to melt evenly.",
                "Assemble with garlic aioli, baby arugula, and heap warm truffle mushrooms on top."
            ],
            chefTip: "Don't salt mushrooms until they start browning, or they will steam instead of searing."
        },
        {
            id: "burger-black-bean",
            title: "Smoky Chipotle Black Bean & Avocado Burger",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["plant-based"],
            prepTime: "15 mins",
            cookTime: "12 mins",
            totalMinutes: 27,
            servings: 4,
            difficulty: "Easy",
            calories: "445 kcal",
            rating: "4.8",
            badge: "Plant-Based",
            featured: false,
            image: "images/cat-burger.jpg",
            summary: "Hearty roasted black bean patties seasoned with cumin and smoked chipotle, crowned with smashed avocado and pickled red onions.",
            ingredients: [
                { amount: 425, unit: "g", item: "black beans, rinsed and oven-dried 10 mins" },
                { amount: 60, unit: "g", item: "rolled oats or panko crumbs" },
                { amount: 1, unit: "whole", item: "ripe avocado, sliced" },
                { amount: 1, unit: "tbsp", item: "minced chipotle in adobo + cumin" },
                { amount: 4, unit: "whole", item: "toasted seeded buns" }
            ],
            steps: [
                "Roast drained black beans at 180°C (350°F) for 10 minutes to dry slightly so patties never turn mushy.",
                "Pulse half the beans with sautéed bell pepper, garlic, chipotle, and oats; fold remaining whole beans by hand.",
                "Form 4 firm patties and sear in olive oil 4 minutes per side until crisp.",
                "Top with avocado slices, cilantro lime crema, and tangy pickled onions."
            ],
            chefTip: "Oven-drying canned beans for 10 minutes eliminates mushiness completely."
        },
        {
            id: "burger-med-lamb",
            title: "Spiced Mediterranean Lamb & Tzatziki Burger",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["gourmet"],
            prepTime: "15 mins",
            cookTime: "10 mins",
            totalMinutes: 25,
            servings: 4,
            difficulty: "Medium",
            calories: "590 kcal",
            rating: "4.7",
            badge: "Chef Twist",
            featured: false,
            image: "images/cat-burger.jpg",
            summary: "Oregano and cumin-kissed lamb patties balanced with cool cucumber-dill tzatziki and salty whipped feta.",
            ingredients: [
                { amount: 650, unit: "g", item: "ground lamb" },
                { amount: 1, unit: "tsp", item: "dried oregano, ground cumin & lemon zest" },
                { amount: 120, unit: "g", item: "cucumber dill tzatziki sauce" },
                { amount: 60, unit: "g", item: "crumbled Greek feta" },
                { amount: 4, unit: "whole", item: "toasted brioche buns + arugula" }
            ],
            steps: [
                "Gently mix ground lamb with grated onion, garlic, oregano, cumin, salt, and pepper without overworking.",
                "Grill or sear patties 4 minutes per side until richly browned.",
                "Spread creamy tzatziki on bottom bun, add arugula, hot lamb patty, and crumbled feta."
            ],
            chefTip: "Light handling keeps ground meat tender and juicy instead of dense."
        },
        {
            id: "burger-maple-bacon",
            title: "Caramelized Onion & Smoky BBQ Crunch Burger",
            category: "burger",
            categoryLabel: "Burger",
            filterTags: ["beef"],
            prepTime: "15 mins",
            cookTime: "12 mins",
            totalMinutes: 27,
            servings: 4,
            difficulty: "Easy",
            calories: "695 kcal",
            rating: "4.9",
            badge: "Crowd Pleaser",
            featured: false,
            image: "images/cat-burger.jpg",
            summary: "Double-seared beef stacked with crispy onion straws, sharp cheddar, and tangy espresso barbecue glaze.",
            ingredients: [
                { amount: 680, unit: "g", item: "ground chuck beef" },
                { amount: 4, unit: "slices", item: "sharp white cheddar" },
                { amount: 80, unit: "ml", item: "espresso bourbon BBQ glaze" },
                { amount: 80, unit: "g", item: "crispy fried onion straws" },
                { amount: 4, unit: "whole", item: "toasted brioche buns" }
            ],
            steps: [
                "Sear seasoned patties on a hot cast-iron griddle for 3 minutes per side.",
                "Brush patties with BBQ glaze during the final minute and melt cheddar on top.",
                "Serve on toasted brioche piled high with crispy onion straws and dill pickles."
            ],
            chefTip: "Add crispy onion straws right before serving so they keep an audible crunch."
        },

        // ======================== PIZZA (6) ========================
        {
            id: "pizza-margherita",
            title: "Wood-Fired Style Neapolitan Margherita",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["neapolitan", "vegetarian"],
            prepTime: "20 mins",
            cookTime: "7 mins",
            totalMinutes: 27,
            servings: 2,
            difficulty: "Medium",
            calories: "580 kcal",
            rating: "5.0",
            badge: "Signature",
            featured: true,
            image: "images/cat-pizza.jpg",
            summary: "Blistered sourdough-fermented crust topped with hand-crushed San Marzano tomatoes, creamy fior di latte mozzarella, and sweet basil.",
            ingredients: [
                { amount: 500, unit: "g", item: "fermented pizza dough (2 balls)" },
                { amount: 180, unit: "g", item: "crushed San Marzano DOP tomatoes + pinch sea salt" },
                { amount: 220, unit: "g", item: "fresh mozzarella di bufala, torn & drained" },
                { amount: 12, unit: "leaves", item: "whole fresh sweet basil leaves" },
                { amount: 2, unit: "tbsp", item: "extra-virgin olive oil" }
            ],
            steps: [
                "Preheat baking steel or inverted sheet pan at your oven's maximum heat (260–290°C / 500–550°F) for 45 minutes.",
                "Gently stretch dough balls outward leaving a puffy 1-inch outer cornicione rim.",
                "Spread a thin layer of salted uncooked crushed San Marzano tomatoes; top evenly with drained fresh mozzarella.",
                "Bake 6–7 minutes (broiling the final 90 seconds) until crust blisters and cheese bubbles.",
                "Crown immediately with fresh basil leaves and a generous swirl of extra-virgin olive oil."
            ],
            chefTip: "Never cook pizza sauce beforehand for Neapolitan pies—it cooks cleanly in the blazing oven while staying vibrant."
        },
        {
            id: "pizza-hot-honey-pepperoni",
            title: "Spicy Honey & Crispy Pepperoni Cup Pie",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["neapolitan"],
            prepTime: "15 mins",
            cookTime: "9 mins",
            totalMinutes: 24,
            servings: 4,
            difficulty: "Easy",
            calories: "640 kcal",
            rating: "4.9",
            badge: "Most Popular",
            featured: false,
            image: "images/cat-pizza.jpg",
            summary: "Charred pepperoni cups crisping in mozzarella and tangy tomato sauce finished with warm chili-infused blossom honey.",
            ingredients: [
                { amount: 500, unit: "g", item: "artisan pizza dough" },
                { amount: 160, unit: "g", item: "crushed tomato garlic sauce" },
                { amount: 200, unit: "g", item: "low-moisture shredded mozzarella" },
                { amount: 110, unit: "g", item: "natural-casing cupping pepperoni" },
                { amount: 2, unit: "tbsp", item: "chili-infused hot honey + oregano" }
            ],
            steps: [
                "Stretch rested dough onto dusted parchment and spread savory tomato sauce.",
                "Layer shredded mozzarella right toward the crust edge and shingle cupping pepperoni across the top.",
                "Bake on a hot steel at 260°C (500°F) for 8–9 minutes until pepperoni edges char and curl.",
                "Drizzle warm hot honey and sprinkle dried oregano before slicing."
            ],
            chefTip: "Natural-casing pepperoni shrinks slightly under high heat into crisp oil-catching cups."
        },
        {
            id: "pizza-truffle-bianca",
            title: "Wild Mushroom & Roasted Garlic White Bianca",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["white-pie", "vegetarian"],
            prepTime: "15 mins",
            cookTime: "10 mins",
            totalMinutes: 25,
            servings: 3,
            difficulty: "Easy",
            calories: "540 kcal",
            rating: "4.8",
            badge: "White Pie",
            featured: false,
            image: "images/cat-pizza.jpg",
            summary: "No-sauce velvety ricotta base topped with thyme-seared wild mushrooms, fontina cheese, and peppery arugula.",
            ingredients: [
                { amount: 450, unit: "g", item: "stretched pizza dough" },
                { amount: 140, unit: "g", item: "garlic-whipped whole milk ricotta" },
                { amount: 180, unit: "g", item: "shredded Fontina & mozzarella" },
                { amount: 200, unit: "g", item: "roasted cremini & oyster mushrooms" },
                { amount: 40, unit: "g", item: "baby arugula + lemon juice drizzle" }
            ],
            steps: [
                "Pre-roast sliced mushrooms with thyme and olive oil for 6 minutes so they never water down the pie.",
                "Spread seasoned ricotta base across stretched dough, scatter Fontina, mozzarella, and roasted mushrooms.",
                "Bake on hot steel 8–9 minutes until bubbling and golden spotted.",
                "Top straight from the oven with lemon-tossed baby arugula and shaved parmesan."
            ],
            chefTip: "Pre-cooking watery vegetables like mushrooms preserves a crisp, crackly undercarriage."
        },
        {
            id: "pizza-detroit-pan",
            title: "Detroit-Style Crispy Cheese-Edge Pan Pizza",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["pan", "vegetarian"],
            prepTime: "20 mins",
            cookTime: "16 mins",
            totalMinutes: 36,
            servings: 4,
            difficulty: "Medium",
            calories: "660 kcal",
            rating: "4.9",
            badge: "Crispy Crust",
            featured: false,
            image: "images/cat-pizza.jpg",
            summary: "Airy focaccia-like rectangular dough baked in an oiled pan with lacy caramelized Wisconsin brick & cheddar frico edges.",
            ingredients: [
                { amount: 550, unit: "g", item: "high-hydration pizza dough" },
                { amount: 280, unit: "g", item: "cubed mozzarella & white cheddar blend" },
                { amount: 220, unit: "g", item: "thick spiced tomato marinara" },
                { amount: 3, unit: "tbsp", item: "olive oil for pan coating" },
                { amount: 1, unit: "tsp", item: "dried Sicilian oregano & basil" }
            ],
            steps: [
                "Coat a 9×13 rectangular dark metal pan with olive oil and press dough softly into the corners over 20 mins.",
                "Pile cheese cubes right against the pan walls to create iconic caramelized frico edges.",
                "Spoon racing stripes of thick spiced marinara over the cheese.",
                "Bake at 245°C (475°F) for 15–16 minutes until sides are dark mahogany crisp."
            ],
            chefTip: "Putting cheese all the way to the oiled pan edge produces crunchy caramelized cheese lace."
        },
        {
            id: "pizza-fig-arugula",
            title: "Caramelized Onion, Goat Cheese & Fig Flatbread",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["white-pie", "vegetarian"],
            prepTime: "15 mins",
            cookTime: "12 mins",
            totalMinutes: 27,
            servings: 3,
            difficulty: "Easy",
            calories: "510 kcal",
            rating: "4.8",
            badge: "Sweet & Savory",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Thin crisp flatbread layered with sweet caramelized onions, tangy goat cheese medallions, figs, and balsamic reduction.",
            ingredients: [
                { amount: 400, unit: "g", item: "thin flatbread or pizza dough" },
                { amount: 1, unit: "cup", item: "slowly caramelized sweet onions" },
                { amount: 110, unit: "g", item: "crumbled goat cheese + mozzarella" },
                { amount: 5, unit: "whole", item: "fresh black mission figs, quartered" },
                { amount: 2, unit: "tbsp", item: "balsamic reduction + fresh rosemary" }
            ],
            steps: [
                "Roll dough thin and brush lightly with rosemary garlic olive oil.",
                "Scatter sweet caramelized onions, mozzarella, goat cheese dollops, and quartered figs.",
                "Bake at 245°C (475°F) for 10–12 minutes until crust edges shatter cleanly.",
                "Top with peppery arugula and zigzag balsamic reduction."
            ],
            chefTip: "Fresh rosemary needles crisping in the oven pair wonderfully with sweet figs and onions."
        },
        {
            id: "pizza-garden-pesto",
            title: "Charred Zucchini, Burrata & Basil Pesto Pie",
            category: "pizza",
            categoryLabel: "Pizza",
            filterTags: ["neapolitan", "vegetarian"],
            prepTime: "15 mins",
            cookTime: "8 mins",
            totalMinutes: 23,
            servings: 3,
            difficulty: "Easy",
            calories: "525 kcal",
            rating: "4.8",
            badge: "Garden Fresh",
            featured: false,
            image: "images/cat-pizza.jpg",
            summary: "Vibrant emerald pesto base baked with shaved zucchini ribbons, blistered sweet corn, and fresh torn burrata.",
            ingredients: [
                { amount: 450, unit: "g", item: "artisan pizza dough" },
                { amount: 90, unit: "g", item: "fresh basil pesto" },
                { amount: 1, unit: "medium", item: "zucchini, thinly shaved into ribbons" },
                { amount: 150, unit: "g", item: "fresh burrata cheese" },
                { amount: 60, unit: "g", item: "shredded mozzarella + toasted pine nuts" }
            ],
            steps: [
                "Spread basil pesto evenly across stretched pizza dough and top lightly with shredded mozzarella.",
                "Arrange thin zucchini ribbons and sweet corn kernels across the surface.",
                "Bake at 260°C (500°F) for 8 minutes until crust bubbles golden.",
                "Tear cool creamy burrata over the hot pie and finish with toasted pine nuts."
            ],
            chefTip: "Add creamy burrata AFTER baking so it stays lusciously cool and creamy against hot crust."
        },

        // ======================== MORE RECIPES (6) ========================
        {
            id: "more-shakshuka",
            title: "Smoky Cast-Iron Herb Shakshuka",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["brunch", "vegetarian", "global"],
            prepTime: "10 mins",
            cookTime: "20 mins",
            totalMinutes: 30,
            servings: 4,
            difficulty: "Easy",
            calories: "310 kcal",
            rating: "4.9",
            badge: "Brunch Icon",
            featured: true,
            image: "images/cat-more.jpg",
            summary: "Pasture-raised eggs poached gently inside a spiced roasted pepper and tomato skillet finished with feta and warm crusty bread.",
            ingredients: [
                { amount: 6, unit: "whole", item: "large eggs" },
                { amount: 800, unit: "g", item: "whole peeled crushed tomatoes" },
                { amount: 2, unit: "whole", item: "sweet red bell peppers, sliced" },
                { amount: 1, unit: "tsp", item: "smoked paprika, ground cumin & harissa" },
                { amount: 75, unit: "g", item: "crumbled feta & fresh cilantro" }
            ],
            steps: [
                "Sauté sliced onions and red bell peppers in olive oil until sweet and tender; stir in garlic, cumin, smoked paprika, and harissa.",
                "Pour in crushed tomatoes and simmer 10 minutes until thick enough to hold wells.",
                "Make 6 shallow wells with a spoon, crack an egg into each, season lightly, and cover skillet for 5–7 minutes until whites set.",
                "Scatter crumbled feta and chopped cilantro; serve directly in the skillet with warm sourdough."
            ],
            chefTip: "Covering the skillet gently steams egg tops without overcooking the golden runny yolks."
        },
        {
            id: "more-espresso-latte",
            title: "PraRoz Brown Sugar Shaken Espresso",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["cafe", "quick"],
            prepTime: "5 mins",
            cookTime: "2 mins",
            totalMinutes: 7,
            servings: 1,
            difficulty: "Easy",
            calories: "140 kcal",
            rating: "4.9",
            badge: "Café Signature",
            featured: false,
            image: "images/cat-more.jpg",
            summary: "Velvety double shot espresso shaken vigorously over ice with cinnamon brown sugar syrup and topped with oat milk foam.",
            ingredients: [
                { amount: 2, unit: "shots", item: "freshly pulled dark espresso (60 ml)" },
                { amount: 1.5, unit: "tbsp", item: "cinnamon brown sugar syrup" },
                { amount: 120, unit: "ml", item: "chilled barista oat or whole milk" },
                { amount: 1, unit: "cup", item: "cracked ice cubes" }
            ],
            steps: [
                "Pull double shot of rich espresso directly over brown sugar syrup and a pinch of Ceylon cinnamon.",
                "Pour into a cocktail shaker packed with ice and shake hard for 12 seconds until thick hazelnut crema foam builds.",
                "Strain espresso and ice into a tall glass and pour chilled barista milk over top for swirling layers."
            ],
            chefTip: "Shaking hot espresso straight with ice creates silky microfoam without needing a milk frother."
        },
        {
            id: "more-street-tacos",
            title: "Charred Chipotle Chicken Street Tacos",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["global", "quick"],
            prepTime: "15 mins",
            cookTime: "12 mins",
            totalMinutes: 27,
            servings: 4,
            difficulty: "Easy",
            calories: "430 kcal",
            rating: "4.9",
            badge: "Street Food",
            featured: false,
            image: "images/cat-more.jpg",
            summary: "Citrus-chili seared chicken folded into warm corn tortillas with avocado, pickled red onions, cilantro, and salsa verde.",
            ingredients: [
                { amount: 550, unit: "g", item: "boneless chicken thighs, diced" },
                { amount: 8, unit: "whole", item: "warmed street-size corn tortillas" },
                { amount: 1, unit: "whole", item: "avocado, sliced + 2 limes" },
                { amount: 60, unit: "g", item: "quick pickled red onions & cilantro" },
                { amount: 120, unit: "ml", item: "roasted tomatillo salsa verde" }
            ],
            steps: [
                "Marinate chicken in lime juice, garlic, cumin, and chipotle chili for 10 minutes.",
                "Sear over high cast-iron heat until charred edges form and juices stay locked inside.",
                "Char corn tortillas briefly over an open burner or dry skillet until pliable.",
                "Layer warm chicken, creamy avocado, pickled onions, cilantro, and bright salsa verde."
            ],
            chefTip: "Double-stacking warmed corn tortillas prevents fillings from splitting through."
        },
        {
            id: "more-spiced-chai",
            title: "Star Anise & Cardamom Masala Chai",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["cafe", "quick"],
            prepTime: "4 mins",
            cookTime: "8 mins",
            totalMinutes: 12,
            servings: 2,
            difficulty: "Easy",
            calories: "125 kcal",
            rating: "4.9",
            badge: "12-Min Brew",
            featured: false,
            image: "images/cat-more.jpg",
            summary: "Aromatic Assam black tea simmered with crushed green cardamom, star anise, ginger, and creamy frothed milk.",
            ingredients: [
                { amount: 240, unit: "ml", item: "filtered water + 240 ml whole milk" },
                { amount: 2, unit: "tbsp", item: "loose Assam black tea leaves" },
                { amount: 4, unit: "pods", item: "green cardamom, lightly crushed" },
                { amount: 1, unit: "whole", item: "star anise + 1 cinnamon stick + ginger coin" },
                { amount: 2, unit: "tsp", item: "raw cane sugar or jaggery" }
            ],
            steps: [
                "Simmer water with crushed cardamom, sliced fresh ginger, star anise, and cinnamon for 3 minutes.",
                "Add Assam black tea leaves and simmer 2 minutes until deep copper color develops.",
                "Pour in whole milk and sugar, bringing gently to a rising boil twice for silky aeration.",
                "Strain from height into ceramic mugs to build natural froth."
            ],
            chefTip: "Freshly crushing green cardamom pods right before steeping unlocks bright essential oils."
        },
        {
            id: "more-flaky-croissant-bake",
            title: "Golden Almond Croissant French Toast Bake",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["brunch", "baked"],
            prepTime: "15 mins",
            cookTime: "28 mins",
            totalMinutes: 43,
            servings: 6,
            difficulty: "Easy",
            calories: "480 kcal",
            rating: "4.8",
            badge: "Weekend Brunch",
            featured: false,
            image: "images/cat-more.jpg",
            summary: "Day-old butter croissants soaked in vanilla bean custard and baked crisp with toasted sliced almonds and warm maple.",
            ingredients: [
                { amount: 6, unit: "whole", item: "day-old butter croissants, halved" },
                { amount: 4, unit: "whole", item: "large eggs" },
                { amount: 360, unit: "ml", item: "whole milk + 120 ml heavy cream" },
                { amount: 60, unit: "g", item: "maple syrup + 1 tsp vanilla extract" },
                { amount: 50, unit: "g", item: "flaked toasted almonds + powdered sugar" }
            ],
            steps: [
                "Arrange torn or halved croissants in a buttered baking dish, overlapping flaky edges upward.",
                "Whisk eggs, milk, cream, maple syrup, vanilla, and cinnamon; pour slowly over croissants.",
                "Rest 15 minutes so custard absorbs, scatter sliced almonds on top.",
                "Bake at 180°C (350°F) for 28 minutes until puffed and caramelized golden."
            ],
            chefTip: "Leaving jagged croissant peaks exposed above the custard bakes into crunchy butter pastry shards."
        },
        {
            id: "more-tuscan-soup",
            title: "Creamy Roasted Tomato & Garlic Sourdough Soup",
            category: "more",
            categoryLabel: "More Recipes",
            filterTags: ["global", "vegetarian"],
            prepTime: "12 mins",
            cookTime: "35 mins",
            totalMinutes: 47,
            servings: 4,
            difficulty: "Easy",
            calories: "280 kcal",
            rating: "4.9",
            badge: "Cozy Bowl",
            featured: false,
            image: "images/hero-feast.jpg",
            summary: "Charred Roma tomatoes and sweet roasted garlic blended silky with fresh basil and served beside warm sourdough.",
            ingredients: [
                { amount: 1.1, unit: "kg", item: "ripe Roma tomatoes, halved" },
                { amount: 1, unit: "head", item: "whole garlic, top trimmed & olive oiled" },
                { amount: 480, unit: "ml", item: "vegetable stock" },
                { amount: 60, unit: "ml", item: "heavy cream or coconut milk" },
                { amount: 0.5, unit: "cup", item: "fresh basil leaves + crusty sourdough" }
            ],
            steps: [
                "Roast halved tomatoes, red onion wedges, and foil-wrapped garlic head at 220°C (425°F) for 30 minutes until charred edges form.",
                "Squeeze sweet roasted garlic cloves into a blender along with roasted tomatoes, stock, and fresh basil.",
                "Blend 60 seconds until velvety smooth, simmer gently with cream, and adjust seasoning.",
                "Serve swirled with olive oil and crispy sourdough toast soldiers."
            ],
            chefTip: "Roasting garlic whole turns sharp cloves into sweet, spreadable butter-like caramel."
        }
    ],

    videos: [
        {
            id: "vid-pasta-emulsion",
            title: "Mastering Silky Pasta Sauces (Zero Clumps)",
            duration: "06:45",
            chef: "Chef Elena Ross",
            category: "Pasta Craft",
            image: "images/cat-pasta.jpg",
            highlights: [
                "00:00 — Why starchy pasta water is liquid gold",
                "02:10 — Off-heat mantecatura technique with Parmigiano",
                "04:30 — Blistering cherry tomatoes & blooming saffron"
            ],
            takeaway: "Use half the usual boiling water to double starch concentration, and always fold hard cheeses off the flame."
        },
        {
            id: "vid-smash-sear",
            title: "The Maillard Crust: Smash Burger Science",
            duration: "05:20",
            chef: "Chef Marcus Vance",
            category: "Griddle Mastery",
            image: "images/cat-burger.jpg",
            highlights: [
                "00:00 — Choosing 80/20 chuck & keeping meat chilled",
                "01:55 — Dry cast-iron heat & thin lacy edge smashing",
                "03:50 — Timing American/cheddar melt & brioche toasting"
            ],
            takeaway: "Never oil the skillet before smashing—lean contact against hot cast iron creates crisp lacy edges."
        },
        {
            id: "vid-neapolitan-dough",
            title: "Stretching Artisan Pizza Dough Without Rolling Pins",
            duration: "08:15",
            chef: "Chef Marco Bellini",
            category: "Artisan Baking",
            image: "images/cat-pizza.jpg",
            highlights: [
                "00:00 — Preserving fermentation air bubbles in the rim",
                "03:15 — Knuckle-draping stretch without tearing centers",
                "06:00 — Oven steel preheating & high-heat broil finish"
            ],
            takeaway: "Push air gently outward toward the crust edge—never roll pizza dough flat with a rolling pin."
        },
        {
            id: "vid-lava-timing",
            title: "Perfect Molten Center Timing Every Bake",
            duration: "04:50",
            chef: "Chef Clara Chen",
            category: "Pastry Lab",
            image: "images/cat-dessert.jpg",
            highlights: [
                "00:00 — Cocoa-dusting ramekins for effortless unmolding",
                "02:05 — Ribbon-stage egg whisking without overbaking",
                "03:45 — Reading the exact 11-minute jiggle cue"
            ],
            takeaway: "Pull lava cakes when edges look matte and set while a 2-inch center ring still softly wobbles."
        }
    ],

    skills: [
        {
            icon: "bi-scissors",
            title: "Pinch Grip & Safe Knife Control",
            level: "Foundation",
            summary: "Pinch the heel of your chef's blade between thumb and index finger while curling your guiding hand into a 'claw'—giving speed, precision, and knuckle safety."
        },
        {
            icon: "bi-fire",
            title: "Heat Control & Maillard Sear",
            level: "Core Technique",
            summary: "Pat proteins and vegetables completely dry before hitting preheated stainless or cast iron. Wait for natural release before flipping for deep golden flavor."
        },
        {
            icon: "bi-droplet-half",
            title: "Balancing Salt, Acid, Fat & Heat",
            level: "Flavor Sense",
            summary: "Season in layers throughout cooking rather than only at the end. When a dish tastes flat even with salt, add a squeeze of fresh lemon or vinegar."
        },
        {
            icon: "bi-cup-hot",
            title: "Emulsions & Pasta Water Magic",
            level: "Sauce Craft",
            summary: "Whisk fat (butter, olive oil, cheese) gradually into warm starch-rich liquid off direct flame to bind watery sauces into glossy restaurant coatings."
        },
        {
            icon: "bi-clock-history",
            title: "Cold Dough Fermentation",
            level: "Baking Skill",
            summary: "Letting pizza or bread dough rest 24–72 hours in the refrigerator builds blistered crusts, complex nutty aroma, and airy digestibility."
        },
        {
            icon: "bi-thermometer-half",
            title: "Mise en Place & Temperature Precision",
            level: "Kitchen Flow",
            summary: "Measure, chop, and organize every ingredient before turning on a burner. Use an instant-read thermometer for tender chicken (74°C) and silky custard (65°C)."
        }
    ]
};
