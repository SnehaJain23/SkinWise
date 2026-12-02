/* ==========================================================================
   SKINWISE — BROWSER RUNTIME ALGORITHMIC ENGINES
   1:1 Runtime parity with src/utils/skinwiseEngine.ts
   ========================================================================== */

(function (global) {
    'use strict';

    const PRODUCT_DATABASE = [
        // --- CLEANSERS ---
        {
            id: 'cln-1',
            brand: 'CeraVe',
            name: 'Hydrating Facial Cleanser',
            category: 'Cleanser',
            budget: 'Drugstore ($)',
            price: '$15.99',
            priceNumeric: 15.99,
            actives: 'Ceramides NP/AP/EOP, Hyaluronic Acid, Glycerin',
            keyIngredients: ['Ceramides', 'Hyaluronic Acid', 'Glycerin'],
            texture: 'Lotion / Cream',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Dullness', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Non-foaming physiological cleanser that cleanses without stripping essential barrier ceramides.',
            usageTip: 'Massage onto damp skin for 60 seconds with lukewarm water.',
            routineSlot: 'both-cleanser'
        },
        {
            id: 'cln-2',
            brand: 'CeraVe',
            name: 'Foaming Facial Cleanser for Normal to Oily Skin',
            category: 'Cleanser',
            budget: 'Drugstore ($)',
            price: '$16.49',
            priceNumeric: 16.49,
            actives: 'Niacinamide, Ceramides NP/AP/EOP, Hyaluronic Acid',
            keyIngredients: ['Niacinamide', 'Ceramides', 'Hyaluronic Acid'],
            texture: 'Gel',
            skinTypes: ['Oily', 'Combination'],
            concerns: ['Acne & Blemishes', 'Enlarged Pores'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Removes excess sebum and debris while preserving the epidermal lipid barrier.',
            usageTip: 'Lather gently in palms before sweeping across T-zone.',
            routineSlot: 'both-cleanser'
        },
        {
            id: 'cln-3',
            brand: 'La Roche-Posay',
            name: 'Toleriane Purifying Foaming Cleanser',
            category: 'Cleanser',
            budget: 'Mid ($$)',
            price: '$21.99',
            priceNumeric: 21.99,
            actives: 'Prebiotic Thermal Water, Niacinamide, Ceramide-3',
            keyIngredients: ['Niacinamide', 'Ceramides', 'Glycerin'],
            texture: 'Gel',
            skinTypes: ['Combination', 'Oily', 'Normal'],
            concerns: ['Acne & Blemishes', 'Enlarged Pores', 'Redness & Flushing'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'pH-balanced dermatological gel cleanser targeting excess oil while calming reactivity.',
            usageTip: 'Use AM and PM; rinse with tepid water to avoid stripping.',
            routineSlot: 'both-cleanser'
        },
        {
            id: 'cln-4',
            brand: 'La Roche-Posay',
            name: 'Toleriane Hydrating Gentle Cleanser',
            category: 'Cleanser',
            budget: 'Mid ($$)',
            price: '$21.99',
            priceNumeric: 21.99,
            actives: 'Ceramide-3, Niacinamide, Panthenol, Thermal Water',
            keyIngredients: ['Ceramides', 'Niacinamide', 'Panthenol'],
            texture: 'Milky Cream',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Milky lipid-preserving cleanser ideal for compromised, dry, or reactive mantles.',
            usageTip: 'Apply with fingertips without washcloth friction.',
            routineSlot: 'both-cleanser'
        },
        {
            id: 'cln-5',
            brand: 'SkinCeuticals',
            name: 'Gentle Cleanser Cream',
            category: 'Cleanser',
            budget: 'Luxury ($$$)',
            price: '$42.00',
            priceNumeric: 42.0,
            actives: 'Allantoin, Glycerin, Emollient Surfactants',
            keyIngredients: ['Allantoin', 'Glycerin'],
            texture: 'Rich Cream',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging', 'Hyperpigmentation'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Clinical non-foaming cream cleanser formulated for post-procedure and sensitive skin.',
            usageTip: 'Massage gently onto dry or damp skin and rinse clean.',
            routineSlot: 'both-cleanser'
        },
        {
            id: 'cln-6',
            brand: 'Youth To The People',
            name: 'Superfood Antioxidant Cleanser',
            category: 'Cleanser',
            budget: 'Luxury ($$$)',
            price: '$39.00',
            priceNumeric: 39.0,
            actives: 'Kale, Spinach, Green Tea, Panthenol (Fragranced Botanical)',
            keyIngredients: ['Green Tea', 'Panthenol'],
            texture: 'Gel',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Dullness', 'Enlarged Pores'],
            ethos: ['Vegan', 'Cruelty-Free'],
            hasFragrance: true,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Phytonutrient-rich gel cleanser with light botanical fragrance for resilient skin.',
            usageTip: 'Emulsify with water into a light foam; best for low-sensitivity skin.',
            routineSlot: 'both-cleanser'
        },

        // --- AM TREATMENTS ---
        {
            id: 'am-1',
            brand: 'The Ordinary',
            name: 'Niacinamide 10% + Zinc 1%',
            category: 'Serum',
            budget: 'Drugstore ($)',
            price: '$6.50',
            priceNumeric: 6.5,
            actives: '10% Niacinamide (Vitamin B3), 1% Zinc PCA',
            keyIngredients: ['Niacinamide', 'Zinc PCA'],
            texture: 'Gel Serum',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Enlarged Pores', 'Hyperpigmentation'],
            ethos: ['Vegan', 'Cruelty-Free', 'Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Regulates sebum production, refines visible pores, and fortifies ceramide synthesis.',
            usageTip: 'Press 2-3 drops onto damp skin prior to moisturizer.',
            routineSlot: 'am-treatment'
        },
        {
            id: 'am-2',
            brand: 'The Ordinary',
            name: 'Hyaluronic Acid 2% + B5 (With Ceramides)',
            category: 'Serum',
            budget: 'Drugstore ($)',
            price: '$9.90',
            priceNumeric: 9.9,
            actives: 'Multi-Molecular Hyaluronic Acid 2%, Panthenol (B5), Ceramides',
            keyIngredients: ['Hyaluronic Acid', 'Panthenol', 'Ceramides'],
            texture: 'Fluid Serum',
            skinTypes: ['Dry', 'Combination', 'Normal', 'Oily'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging', 'Dullness'],
            ethos: ['Vegan', 'Cruelty-Free', 'Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Multi-depth humectant replenishment that plumps dehydration lines without stinging.',
            usageTip: 'Always apply to slightly damp skin and seal immediately with moisturizer.',
            routineSlot: 'am-treatment'
        },
        {
            id: 'am-3',
            brand: "Paula's Choice",
            name: '10% Niacinamide Booster',
            category: 'Serum',
            budget: 'Mid ($$)',
            price: '$46.00',
            priceNumeric: 46.0,
            actives: '10% Niacinamide, Vitamin C Derivative, Licorice Root, Panthenol',
            keyIngredients: ['Niacinamide', 'Panthenol', 'Licorice Root'],
            texture: 'Watery Fluid',
            skinTypes: ['Combination', 'Oily', 'Normal', 'Dry'],
            concerns: ['Hyperpigmentation', 'Enlarged Pores', 'Acne & Blemishes', 'Dullness', 'Redness & Flushing'],
            ethos: ['Fragrance-Free', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Concentrated Vitamin B3 booster that inhibits melanin transfer and calms barrier stress.',
            usageTip: 'Apply 3 drops directly or mix into your morning moisturizer.',
            routineSlot: 'am-treatment'
        },
        {
            id: 'am-4',
            brand: 'Naturium',
            name: 'Vitamin C Complex Serum',
            category: 'Serum',
            budget: 'Mid ($$)',
            price: '$22.00',
            priceNumeric: 22.0,
            actives: 'Encapsulated L-Ascorbic Acid, Sodium Ascorbyl Phosphate, Hyaluronic Acid',
            keyIngredients: ['Vitamin C (L-Ascorbic Acid)', 'Hyaluronic Acid'],
            texture: 'Gel-Fluid',
            skinTypes: ['Normal', 'Combination', 'Oily', 'Dry'],
            concerns: ['Hyperpigmentation', 'Dullness', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Vegan', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: true,
            comedogenicRating: 0,
            paoMonths: 6,
            desc: 'Stabilized dual Vitamin C complex neutralizing free radicals and brightening dark spots.',
            usageTip: 'Apply in the AM prior to moisturizer and broad-spectrum SPF.',
            routineSlot: 'am-treatment'
        },
        {
            id: 'am-5',
            brand: 'SkinCeuticals',
            name: 'C E Ferulic Antioxidant Serum',
            category: 'Serum',
            budget: 'Luxury ($$$)',
            price: '$182.00',
            priceNumeric: 182.0,
            actives: '15% L-Ascorbic Acid, 1% Alpha Tocopherol, 0.5% Ferulic Acid',
            keyIngredients: ['Vitamin C (L-Ascorbic Acid)', 'Ferulic Acid & Vitamin E'],
            texture: 'Fluid',
            skinTypes: ['Normal', 'Dry', 'Combination'],
            concerns: ['Hyperpigmentation', 'Fine Lines & Aging', 'Dullness'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: true,
            comedogenicRating: 0,
            paoMonths: 3,
            desc: 'Gold-standard patented antioxidant serum delivering 8x environmental photoprotection.',
            usageTip: 'Press 4-5 drops onto dry skin every morning before SPF. Store away from heat.',
            routineSlot: 'am-treatment'
        },
        {
            id: 'am-6',
            brand: 'SkinCeuticals',
            name: 'Phyto Corrective Gel',
            category: 'Serum',
            budget: 'Luxury ($$$)',
            price: '$82.00',
            priceNumeric: 82.0,
            actives: 'Hyaluronic Acid, Cucumber, Mulberry, Centella Complex (Botanical Oil)',
            keyIngredients: ['Hyaluronic Acid', 'Centella Asiatica'],
            texture: 'Gel Serum',
            skinTypes: ['Combination', 'Dry', 'Oily', 'Normal'],
            concerns: ['Redness & Flushing', 'Barrier Damage', 'Acne & Blemishes'],
            ethos: ['Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: true,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Calming botanical gel with thyme and eucalyptus extracts (excluded for essential-oil sensitivities).',
            usageTip: 'Apply 2-3 drops to visibly calm flushing on non-allergic skin.',
            routineSlot: 'am-treatment'
        },

        // --- PM TREATMENTS ---
        {
            id: 'pm-1',
            brand: 'The Ordinary',
            name: 'Azelaic Acid Suspension 10%',
            category: 'Serum',
            budget: 'Drugstore ($)',
            price: '$12.20',
            priceNumeric: 12.2,
            actives: '10% Micronized Azelaic Acid',
            keyIngredients: ['Azelaic Acid'],
            texture: 'Cream-Gel',
            skinTypes: ['Combination', 'Oily', 'Dry', 'Normal'],
            concerns: ['Redness & Flushing', 'Acne & Blemishes', 'Hyperpigmentation', 'Barrier Damage'],
            ethos: ['Fragrance-Free', 'Vegan', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Gentle multifunctional brightener & anti-redness active tolerated even by rosacea-prone skin.',
            usageTip: 'Apply a pea-sized layer in PM before moisturizer to calm redness and blemishes.',
            routineSlot: 'pm-treatment'
        },
        {
            id: 'pm-2',
            brand: 'Differin',
            name: 'Adapalene Gel 0.1% Acne Treatment',
            category: 'Serum',
            budget: 'Drugstore ($)',
            price: '$14.99',
            priceNumeric: 14.99,
            actives: '0.1% Adapalene (Dermatologist-Grade Retinoid)',
            keyIngredients: ['Retinol (Vitamin A)'],
            texture: 'Gel',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Enlarged Pores', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: true,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Third-generation retinoid regulating follicular cell turnover to clear deep comedones.',
            usageTip: 'Apply a thin pea-sized amount 2-3 nights/week over dry skin; buffer with ceramides.',
            routineSlot: 'pm-treatment'
        },
        {
            id: 'pm-3',
            brand: "Paula's Choice",
            name: 'Skin Perfecting 2% BHA Liquid Exfoliant',
            category: 'Serum',
            budget: 'Mid ($$)',
            price: '$35.00',
            priceNumeric: 35.0,
            actives: '2% Salicylic Acid (BHA), Green Tea Extract',
            keyIngredients: ['Salicylic Acid (BHA)', 'Green Tea'],
            texture: 'Fluid',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Enlarged Pores', 'Dullness'],
            ethos: ['Fragrance-Free', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: true,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Oil-soluble beta-hydroxy acid that decongests pores and smooths closed comedones.',
            usageTip: 'Use 2-3 alternate PM nights; never layer on the same night as Retinol.',
            routineSlot: 'pm-treatment'
        },
        {
            id: 'pm-4',
            brand: "Paula's Choice",
            name: '10% Azelaic Acid Booster',
            category: 'Serum',
            budget: 'Mid ($$)',
            price: '$39.00',
            priceNumeric: 39.0,
            actives: '10% Azelaic Acid, Licorice Root, Allantoin',
            keyIngredients: ['Azelaic Acid', 'Allantoin'],
            texture: 'Light Cream-Gel',
            skinTypes: ['Combination', 'Dry', 'Oily', 'Normal'],
            concerns: ['Redness & Flushing', 'Hyperpigmentation', 'Acne & Blemishes', 'Barrier Damage'],
            ethos: ['Fragrance-Free', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Calming multi-action booster fading post-blemish marks and reducing sensitivity.',
            usageTip: 'Safe for sensitive skin; apply nightly before ceramide moisturizer.',
            routineSlot: 'pm-treatment'
        },
        {
            id: 'pm-5',
            brand: 'Medik8',
            name: 'Crystal Retinal 3 Stable Retinaldehyde',
            category: 'Serum',
            budget: 'Luxury ($$$)',
            price: '$68.00',
            priceNumeric: 68.0,
            actives: '0.03% Encapsulated Retinaldehyde, Hyaluronic Acid, Glycerin',
            keyIngredients: ['Retinol (Vitamin A)', 'Hyaluronic Acid'],
            texture: 'Serum Cream',
            skinTypes: ['Normal', 'Combination', 'Dry', 'Oily'],
            concerns: ['Fine Lines & Aging', 'Hyperpigmentation', 'Acne & Blemishes', 'Dullness'],
            ethos: ['Fragrance-Free', 'Vegan', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: true,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Time-release encapsulated retinal delivering clinical renewal with minimal barrier disruption.',
            usageTip: 'Phase in twice weekly in PM, advancing gradually as tolerance builds.',
            routineSlot: 'pm-treatment'
        },
        {
            id: 'pm-6',
            brand: 'Augustinus Bader',
            name: 'The Soothing Barrier Serum (TFC8)',
            category: 'Serum',
            budget: 'Luxury ($$$)',
            price: '$145.00',
            priceNumeric: 145.0,
            actives: 'Niacinamide, Ceramides, Squalane, Amino Acid Complex',
            keyIngredients: ['Niacinamide', 'Ceramides', 'Squalane'],
            texture: 'Silky Emulsion',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Vegan', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 6,
            desc: 'Ultra-gentle cellular recovery serum designed for highly reactive, barrier-depleted skin.',
            usageTip: 'Press 2 pumps gently across cheeks and perimeter before evening balm.',
            routineSlot: 'pm-treatment'
        },

        // --- MOISTURIZERS ---
        {
            id: 'mst-1',
            brand: 'CeraVe',
            name: 'PM Facial Moisturizing Lotion',
            category: 'Moisturizer',
            budget: 'Drugstore ($)',
            price: '$16.99',
            priceNumeric: 16.99,
            actives: 'Ceramides NP/AP/EOP, Niacinamide 4%, Hyaluronic Acid',
            keyIngredients: ['Ceramides', 'Niacinamide', 'Hyaluronic Acid'],
            texture: 'Oil-Free Lotion',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Barrier Damage', 'Redness & Flushing', 'Enlarged Pores'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Weightless MVE-delivery lotion combining barrier ceramides with soothing niacinamide.',
            usageTip: 'Apply liberally AM and PM without clogging acne-prone pores.',
            routineSlot: 'both-moisturizer'
        },
        {
            id: 'mst-2',
            brand: 'Vanicream',
            name: 'Daily Facial Moisturizer with Ceramides & Squalane',
            category: 'Moisturizer',
            budget: 'Drugstore ($)',
            price: '$14.49',
            priceNumeric: 14.49,
            actives: '5 Biomimetic Ceramides, Squalane, Hyaluronic Acid',
            keyIngredients: ['Ceramides', 'Squalane', 'Hyaluronic Acid'],
            texture: 'Cream Lotion',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Ultra-minimalist dermatologist formula free of dyes, fragrance, lanolin, and parabens.',
            usageTip: 'Ideal for reactive or sensitized skin needing immediate TEWL reduction.',
            routineSlot: 'both-moisturizer'
        },
        {
            id: 'mst-3',
            brand: 'KraveBeauty',
            name: 'Great Barrier Relief',
            category: 'Moisturizer',
            budget: 'Mid ($$)',
            price: '$28.00',
            priceNumeric: 28.0,
            actives: 'Tamanu Oil 10%, Squalane, Ceramides, Niacinamide 2%',
            keyIngredients: ['Ceramides', 'Squalane', 'Niacinamide'],
            texture: 'Cream / Emulsion',
            skinTypes: ['Combination', 'Dry', 'Normal'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Hyperpigmentation'],
            ethos: ['Vegan', 'Cruelty-Free', 'Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 1,
            paoMonths: 12,
            desc: 'Restorative skin barrier cream-serum supplying biomimetic fatty acids to calm irritation.',
            usageTip: 'Press gently into skin as your lipid seal; layer over serums.',
            routineSlot: 'both-moisturizer'
        },
        {
            id: 'mst-4',
            brand: 'ILLIYOON',
            name: 'Ceramide Ato Concentrate Cream',
            category: 'Moisturizer',
            budget: 'Mid ($$)',
            price: '$24.00',
            priceNumeric: 24.0,
            actives: 'Encapsulated Ceramide NP, Cholesterol, Free Fatty Acids (3:1:1)',
            keyIngredients: ['Ceramides', 'Cholesterol'],
            texture: 'Rich Barrier Cream',
            skinTypes: ['Dry', 'Combination', 'Normal'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Clinical Korean 3:1:1 ceramide lipid complex that repairs micro-fissures overnight.',
            usageTip: 'Apply a generous layer at night to seal moisture in arid climates.',
            routineSlot: 'both-moisturizer'
        },
        {
            id: 'mst-5',
            brand: 'SkinCeuticals',
            name: 'Triple Lipid Restore 2:4:2',
            category: 'Moisturizer',
            budget: 'Luxury ($$$)',
            price: '$155.00',
            priceNumeric: 155.0,
            actives: '2% Pure Ceramides, 4% Natural Cholesterol, 2% Fatty Acids',
            keyIngredients: ['Ceramides', 'Cholesterol'],
            texture: 'Velvet Cream',
            skinTypes: ['Dry', 'Normal', 'Combination'],
            concerns: ['Fine Lines & Aging', 'Barrier Damage', 'Dullness'],
            ethos: ['Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: true,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 1,
            paoMonths: 12,
            desc: 'Patented anti-aging lipid ratio cream (note: contains trace aromatic oils).',
            usageTip: 'Warm between fingertips and press onto skin; best for non-reactive barriers.',
            routineSlot: 'both-moisturizer'
        },
        {
            id: 'mst-6',
            brand: 'Dieux Skin',
            name: 'Instant Angel Lipid Rich Cream',
            category: 'Moisturizer',
            budget: 'Luxury ($$$)',
            price: '$54.00',
            priceNumeric: 54.0,
            actives: 'Phytosterols, Ceramides, Squalane, Dipalmityl Hydroxyproline, Urea',
            keyIngredients: ['Ceramides', 'Squalane', 'Glycerin'],
            texture: 'Breathable Rich Cream',
            skinTypes: ['Dry', 'Combination', 'Normal', 'Oily'],
            concerns: ['Barrier Damage', 'Redness & Flushing', 'Fine Lines & Aging', 'Hyperpigmentation'],
            ethos: ['Fragrance-Free', 'Vegan', 'Cruelty-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Fragrance-free clinical lipid barrier cream engineered for zero essential-oil reactivity.',
            usageTip: 'Use morning and night to fortify lipid density without heaviness.',
            routineSlot: 'both-moisturizer'
        },

        // --- SUNSCREENS (SPF) ---
        {
            id: 'spf-1',
            brand: 'Beauty of Joseon',
            name: 'Relief Sun: Rice + Probiotics SPF 50+ PA++++',
            category: 'SPF',
            budget: 'Drugstore ($)',
            price: '$18.00',
            priceNumeric: 18.0,
            actives: 'Rice Extract 30%, Niacinamide, Broad Spectrum UV Filters SPF 50+',
            keyIngredients: ['Niacinamide', 'Glycerin'],
            texture: 'Weightless Cream',
            skinTypes: ['Dry', 'Combination', 'Normal', 'Oily'],
            concerns: ['Hyperpigmentation', 'Barrier Damage', 'Dullness', 'Fine Lines & Aging'],
            ethos: ['Fragrance-Free', 'Cruelty-Free', 'Vegan', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Zero-white-cast hydrating broad-spectrum SPF 50+ with soothing grain ferments.',
            usageTip: 'Apply two finger lengths as the final AM step 15 minutes before UV exposure.',
            routineSlot: 'am-spf'
        },
        {
            id: 'spf-2',
            brand: 'La Roche-Posay',
            name: 'Anthelios Mineral Tinted Sunscreen SPF 50',
            category: 'SPF',
            budget: 'Mid ($$)',
            price: '$37.99',
            priceNumeric: 37.99,
            actives: 'Titanium Dioxide 11%, Zinc Oxide 5%, Iron Oxides, Cell-Ox Shield',
            keyIngredients: ['Zinc Oxide', 'Titanium Dioxide'],
            texture: 'Fluid',
            skinTypes: ['Combination', 'Oily', 'Normal', 'Dry'],
            concerns: ['Hyperpigmentation', 'Redness & Flushing', 'Acne & Blemishes', 'Barrier Damage'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 6,
            desc: '100% mineral broad-spectrum fluid with iron oxides to shield melasma from visible light.',
            usageTip: 'Shake well before use; reapply every 2 hours during direct sun exposure.',
            routineSlot: 'am-spf'
        },
        {
            id: 'spf-3',
            brand: 'EltaMD',
            name: 'UV Clear Broad-Spectrum SPF 46',
            category: 'SPF',
            budget: 'Mid ($$)',
            price: '$43.00',
            priceNumeric: 43.0,
            actives: '9% Transparent Zinc Oxide, 5% Niacinamide, Hyaluronic Acid',
            keyIngredients: ['Zinc Oxide', 'Niacinamide', 'Hyaluronic Acid'],
            texture: 'Silky Oil-Free Fluid',
            skinTypes: ['Oily', 'Combination', 'Normal'],
            concerns: ['Acne & Blemishes', 'Redness & Flushing', 'Hyperpigmentation', 'Enlarged Pores'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Dermatologist-favorite oil-free zinc SPF formulated specifically for acne & rosacea skin.',
            usageTip: 'Apply generously over moisturizer every morning; zero pore congestion.',
            routineSlot: 'am-spf'
        },
        {
            id: 'spf-4',
            brand: 'ISDIN',
            name: 'Eryfotona Actinica Ultralight Mineral SPF 50+',
            category: 'SPF',
            budget: 'Luxury ($$$)',
            price: '$66.00',
            priceNumeric: 66.0,
            actives: '11% Zinc Oxide, DNA Repairsomes (Photolyase), Vitamin E',
            keyIngredients: ['Zinc Oxide', 'Vitamin E'],
            texture: 'Ultralight Emulsion',
            skinTypes: ['Dry', 'Combination', 'Normal', 'Oily'],
            concerns: ['Fine Lines & Aging', 'Hyperpigmentation', 'Redness & Flushing', 'Barrier Damage'],
            ethos: ['Fragrance-Free', 'Non-Comedogenic'],
            hasFragrance: false,
            hasEssentialOils: false,
            hasDirectAcid: false,
            hasRetinoid: false,
            hasVitaminC: false,
            comedogenicRating: 0,
            paoMonths: 12,
            desc: 'Medical-grade mineral photoprotection fortified with DNA-repair enzymes.',
            usageTip: 'Shake vigorously for 10 seconds before applying to face and neck.',
            routineSlot: 'am-spf'
        }
    ];

    const BUDGET_RANK = {
        'Drugstore ($)': 1,
        'Mid ($$)': 2,
        'Luxury ($$$)': 3
    };

    function isProductSafeForProfile(product, profile) {
        const isSensitive =
            profile.sensitivity === 'Moderate' ||
            profile.sensitivity === 'High / Rosacea' ||
            (profile.barrier || '').toLowerCase().includes('compromised') ||
            (profile.barrier || '').toLowerCase().includes('inflamed');

        const allergiesLower = (profile.allergies || []).map(a => a.toLowerCase());
        const ethosLower = (profile.ethos || []).map(e => e.toLowerCase());

        if (
            product.hasFragrance &&
            (isSensitive ||
                allergiesLower.some(a => a.includes('fragrance')) ||
                ethosLower.some(e => e.includes('fragrance-free')))
        ) {
            return false;
        }

        if (
            product.hasEssentialOils &&
            (isSensitive || allergiesLower.some(a => a.includes('essential oil')))
        ) {
            return false;
        }

        if (
            product.hasVitaminC &&
            (allergiesLower.some(a => a.includes('ascorbic')) ||
                profile.sensitivity === 'High / Rosacea' ||
                (profile.barrier || '').toLowerCase().includes('inflamed'))
        ) {
            return false;
        }

        if (
            product.hasDirectAcid &&
            (profile.sensitivity === 'High / Rosacea' ||
                (profile.barrier || '').toLowerCase().includes('inflamed') ||
                allergiesLower.some(a => a.includes('aha') || a.includes('glycolic')))
        ) {
            return false;
        }

        if (
            product.hasRetinoid &&
            (profile.sensitivity === 'High / Rosacea' ||
                (profile.barrier || '').toLowerCase().includes('inflamed'))
        ) {
            return false;
        }

        return true;
    }

    function scoreProductForProfile(product, profile) {
        if (!isProductSafeForProfile(product, profile)) {
            return 42;
        }
        let score = 68;
        if (product.skinTypes.includes(profile.skinType)) {
            score += 12;
        }
        const matchedConcerns = (profile.concerns || []).filter(c => product.concerns.includes(c)).length;
        score += Math.min(12, matchedConcerns * 6);

        const targetRank = BUDGET_RANK[profile.budget] || 2;
        const prodRank = BUDGET_RANK[product.budget] || 2;
        const diff = Math.abs(targetRank - prodRank);
        if (diff === 0) score += 7;
        else if (diff === 1) score += 3;

        const ethosMatch = (profile.ethos || []).filter(e => product.ethos.includes(e)).length;
        score += Math.min(3, ethosMatch);

        return Math.max(50, Math.min(99, Math.round(score)));
    }

    function selectBestProduct(candidates, profile, excludeIds) {
        const excluded = excludeIds || [];
        let pool = candidates.filter(p => !excluded.includes(p.id) && isProductSafeForProfile(p, profile));
        if (pool.length === 0) {
            pool = candidates.filter(p => !excluded.includes(p.id));
        }

        const targetRank = BUDGET_RANK[profile.budget] || 2;
        const exactBudget = pool.filter(p => BUDGET_RANK[p.budget] === targetRank);
        const affordableOrExact = pool.filter(p => BUDGET_RANK[p.budget] <= targetRank);

        const rankedPool =
            exactBudget.length > 0
                ? exactBudget
                : affordableOrExact.length > 0
                    ? affordableOrExact
                    : pool;

        const sorted = rankedPool.slice().sort((a, b) => {
            const diff = scoreProductForProfile(b, profile) - scoreProductForProfile(a, profile);
            if (diff !== 0) return diff;
            return a.id.localeCompare(b.id);
        });

        return sorted[0];
    }

    function generateRoutine(profile) {
        const cleansers = PRODUCT_DATABASE.filter(p => p.category === 'Cleanser');
        const amTreatments = PRODUCT_DATABASE.filter(p => p.routineSlot === 'am-treatment');
        const pmTreatments = PRODUCT_DATABASE.filter(p => p.routineSlot === 'pm-treatment');
        const moisturizers = PRODUCT_DATABASE.filter(p => p.category === 'Moisturizer');
        const sunscreens = PRODUCT_DATABASE.filter(p => p.category === 'SPF');

        const selectedCleanser = selectBestProduct(cleansers, profile);
        const selectedAmSerum = selectBestProduct(amTreatments, profile);
        const selectedMoisturizer = selectBestProduct(moisturizers, profile);
        const selectedSpf = selectBestProduct(sunscreens, profile);
        const selectedPmTreatment = selectBestProduct(pmTreatments, profile, [selectedAmSerum.id]);

        let selectedPmMoisturizer = selectedMoisturizer;
        if (
            ((profile.climate || '').includes('Arid') ||
                (profile.climate || '').includes('Cold') ||
                profile.skinType === 'Dry' ||
                (profile.barrier || '').includes('Compromised')) &&
            moisturizers.length > 1
        ) {
            const richCandidates = moisturizers.filter(
                m =>
                    isProductSafeForProfile(m, profile) &&
                    (m.texture.toLowerCase().includes('cream') || m.texture.toLowerCase().includes('barrier'))
            );
            if (richCandidates.length > 0) {
                selectedPmMoisturizer = selectBestProduct(richCandidates, profile);
            }
        }

        const sensitivityTag =
            profile.sensitivity === 'High / Rosacea'
                ? 'Zero-fragrance, low-reactivity protocol'
                : profile.sensitivity === 'Moderate'
                    ? 'Fragrance-free barrier-safe selection'
                    : 'Optimized clinical potency';

        const concernStr = (profile.concerns && profile.concerns.length > 0)
            ? profile.concerns.slice(0, 2).join(' & ')
            : 'barrier balance';

        const am = [
            {
                id: 'am-step-1',
                order: '01',
                category: 'PHYSIOLOGICAL CLEANSING',
                productId: selectedCleanser.id,
                brand: selectedCleanser.brand,
                prod: `${selectedCleanser.brand} ${selectedCleanser.name}`,
                actives: selectedCleanser.actives,
                freq: 'Daily AM',
                price: selectedCleanser.price,
                why: `Matched for ${profile.skinType} skin (${profile.budget}). ${selectedCleanser.desc} ${selectedCleanser.usageTip}`
            },
            {
                id: 'am-step-2',
                order: '02',
                category: 'TARGETED AM TREATMENT',
                productId: selectedAmSerum.id,
                brand: selectedAmSerum.brand,
                prod: `${selectedAmSerum.brand} ${selectedAmSerum.name}`,
                actives: selectedAmSerum.actives,
                freq: 'Daily AM',
                price: selectedAmSerum.price,
                why: `${sensitivityTag} targeting ${concernStr}. ${selectedAmSerum.desc}`
            },
            {
                id: 'am-step-3',
                order: '03',
                category: 'BARRIER LIPID MOISTURIZER',
                productId: selectedMoisturizer.id,
                brand: selectedMoisturizer.brand,
                prod: `${selectedMoisturizer.brand} ${selectedMoisturizer.name}`,
                actives: selectedMoisturizer.actives,
                freq: 'Daily AM',
                price: selectedMoisturizer.price,
                why: `Calibrated for ${profile.climate} climate & ${profile.barrier}. ${selectedMoisturizer.desc}`
            },
            {
                id: 'am-step-4',
                order: '04',
                category: 'BROAD-SPECTRUM PHOTOPROTECTION',
                productId: selectedSpf.id,
                brand: selectedSpf.brand,
                prod: `${selectedSpf.brand} ${selectedSpf.name}`,
                actives: selectedSpf.actives,
                freq: 'Daily AM (Mandatory)',
                price: selectedSpf.price,
                why: `Essential for ${profile.uv} UV exposure. ${selectedSpf.desc} ${selectedSpf.usageTip}`
            }
        ];

        const pmFreq =
            selectedPmTreatment.hasDirectAcid || selectedPmTreatment.hasRetinoid
                ? profile.sensitivity === 'Low'
                    ? '3–4 PM Nights / Week'
                    : 'Alternate PM Nights (2–3x/wk)'
                : 'Daily PM';

        const pm = [
            {
                id: 'pm-step-1',
                order: '01',
                category: 'EVENING PURIFYING CLEANSE',
                productId: selectedCleanser.id,
                brand: selectedCleanser.brand,
                prod: `${selectedCleanser.brand} ${selectedCleanser.name}`,
                actives: selectedCleanser.actives,
                freq: 'Daily PM',
                price: selectedCleanser.price,
                why: 'Dissolves daytime SPF, sebum, and urban particulates while protecting your pH 5.5 acid mantle.'
            },
            {
                id: 'pm-step-2',
                order: '02',
                category: 'CELLULAR REPAIR ACTIVE',
                productId: selectedPmTreatment.id,
                brand: selectedPmTreatment.brand,
                prod: `${selectedPmTreatment.brand} ${selectedPmTreatment.name}`,
                actives: selectedPmTreatment.actives,
                freq: pmFreq,
                price: selectedPmTreatment.price,
                why: `Conflict-free PM active selected for ${concernStr} (${sensitivityTag}). ${selectedPmTreatment.usageTip}`
            },
            {
                id: 'pm-step-3',
                order: '03',
                category: 'OVERNIGHT BARRIER RECOVERY',
                productId: selectedPmMoisturizer.id,
                brand: selectedPmMoisturizer.brand,
                prod: `${selectedPmMoisturizer.brand} ${selectedPmMoisturizer.name}`,
                actives: selectedPmMoisturizer.actives,
                freq: 'Daily PM',
                price: selectedPmMoisturizer.price,
                why: `Replenishes overnight transepidermal water loss (TEWL) and buffers active treatment step. ${selectedPmMoisturizer.desc}`
            }
        ];

        return {
            am,
            pm,
            isPrescriptionActive: false,
            generatedAt: new Date().toISOString()
        };
    }

    function buildPrescriptionRoutine(rx) {
        const am = [];
        const pm = [];

        rx.items.forEach((item, idx) => {
            const base = {
                category: item.category,
                prod: item.name,
                actives: item.actives,
                why: `${item.instructions} (Prescribed by ${rx.doctorName})`,
                isPrescription: true
            };

            if (item.timing === 'AM' || item.timing === 'AM / PM') {
                am.push(Object.assign({}, base, {
                    id: `rx-am-${idx + 1}`,
                    order: String(am.length + 1).padStart(2, '0'),
                    freq: item.isRxActive ? 'Daily AM (Rx Active)' : 'Daily AM'
                }));
            }

            if (item.timing === 'PM' || item.timing === 'AM / PM') {
                pm.push(Object.assign({}, base, {
                    id: `rx-pm-${idx + 1}`,
                    order: String(pm.length + 1).padStart(2, '0'),
                    freq: item.isRxActive ? 'Daily PM (Rx Active)' : 'Daily PM'
                }));
            }
        });

        return {
            am,
            pm,
            isPrescriptionActive: true,
            prescribedBy: rx.doctorName,
            generatedAt: new Date().toISOString()
        };
    }

    function normalizeIngredientKey(val) {
        const lower = (val || '').toLowerCase();
        if (lower.includes('retinol') || lower.includes('retinoid') || lower.includes('retinal') || lower.includes('adapalene') || lower.includes('tretinoin')) return 'retinoid';
        if (lower.includes('glycolic') || lower.includes('lactic') || lower.includes('mandelic') || lower.includes('aha')) return 'aha';
        if (lower.includes('salicylic') || lower.includes('bha')) return 'bha';
        if (lower.includes('vitamin c') || lower.includes('ascorbic')) return 'vitc';
        if (lower.includes('copper peptide') || lower.includes('ghk-cu')) return 'copper';
        if (lower.includes('benzoyl')) return 'bpo';
        if (lower.includes('niacinamide') || lower.includes('vitamin b3')) return 'niacinamide';
        if (lower.includes('hyaluronic')) return 'ha';
        if (lower.includes('ceramide') || lower.includes('lipid')) return 'ceramide';
        if (lower.includes('ferulic') || lower.includes('vitamin e') || lower.includes('tocopherol')) return 'ferulic';
        if (lower.includes('azelaic')) return 'azelaic';
        return lower.trim();
    }

    function checkIngredientConflict(ingA, ingB) {
        const a = normalizeIngredientKey(ingA);
        const b = normalizeIngredientKey(ingB);
        const pair = new Set([a, b]);

        if (a === b) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'caution',
                badgeLabel: 'REDUNDANT STACKING',
                scoreLabel: 'Caution • Avoid Double-Dosing',
                score: 60,
                description: `Layering two formulas containing ${ingA} increases sensitization risk without proportional clinical benefit.`,
                timingProtocol: 'Choose one well-formulated product rather than stacking duplicate concentrations.'
            };
        }

        if (pair.has('retinoid') && (pair.has('aha') || pair.has('bha'))) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'conflict',
                badgeLabel: 'STRICT CONFLICT (RED)',
                scoreLabel: 'High Barrier Irritation Risk • 15/100',
                score: 15,
                description: 'Combining Retinoids with direct AHA/BHA exfoliating acids (Glycolic or Salicylic) causes excessive stratum corneum stripping, acute stinging, and high barrier irritation risk.',
                timingProtocol: 'Never layer in the same routine. Use Skin Cycling: Exfoliation on Night 1, Retinoid on Night 2, followed by 2 barrier recovery nights.'
            };
        }

        if (pair.has('vitc') && pair.has('copper')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'conflict',
                badgeLabel: 'STRICT CONFLICT (RED)',
                scoreLabel: 'Oxidation & pH Neutralization • 10/100',
                score: 10,
                description: 'Copper ions catalyze rapid oxidation of Pure L-Ascorbic Acid, while the low pH (<3.5) of Vitamin C hydrolyzes and neutralizes Copper Peptides.',
                timingProtocol: 'Strictly separate: apply Pure Vitamin C in the AM under SPF and Copper Peptides in the PM.'
            };
        }

        if (pair.has('vitc') && pair.has('bpo')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'conflict',
                badgeLabel: 'STRICT CONFLICT (RED)',
                scoreLabel: 'Oxidation & pH Neutralization • 12/100',
                score: 12,
                description: 'Benzoyl Peroxide is a strong pro-oxidant that immediately oxidizes Pure Vitamin C (L-Ascorbic Acid) on contact, neutralizing antioxidant efficacy and irritating the skin.',
                timingProtocol: 'Do not combine. Use Pure Vitamin C in the AM and Benzoyl Peroxide in the PM (or on alternate days).'
            };
        }

        if (pair.has('retinoid') && pair.has('bpo')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'conflict',
                badgeLabel: 'CHEMICAL INACTIVATION (RED)',
                scoreLabel: 'Oxidation & Irritation Risk • 10/100',
                score: 10,
                description: 'Benzoyl Peroxide oxidizes and chemically deactivates unencapsulated Retinol molecules while amplifying dryness and peeling.',
                timingProtocol: 'Separate completely: Benzoyl Peroxide Wash in AM, Retinol in PM.'
            };
        }

        if (pair.has('aha') && pair.has('bha')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'caution',
                badgeLabel: 'CAUTION • OVER-EXFOLIATION',
                scoreLabel: 'Score: 52/100 (pH Dependent)',
                score: 52,
                description: 'Stacking two separate direct exfoliating acid formulas can disrupt the pH 5.5 acid mantle and elevate TEWL.',
                timingProtocol: 'Alternate exfoliation nights or use a single pre-balanced multi-acid formula max 1–2x weekly.'
            };
        }

        if (pair.has('vitc') && (pair.has('aha') || pair.has('bha'))) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'caution',
                badgeLabel: 'CAUTION (LOW-pH STACKING)',
                scoreLabel: 'Score: 62/100 (Buffer Needed)',
                score: 62,
                description: 'Both are low-pH acidic actives. Stacking them back-to-back may trigger transient flushing and stinging on moderate or sensitive skin.',
                timingProtocol: 'Apply Vitamin C in the AM for UV protection and AHA/BHA exfoliants in the PM.'
            };
        }

        if (pair.has('vitc') && pair.has('retinoid')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'caution',
                badgeLabel: 'CAUTION (pH SEPARATION)',
                scoreLabel: 'Score: 65/100 (Separate AM/PM)',
                score: 65,
                description: 'L-Ascorbic Acid functions at low pH (<3.5) while Retinol converts best near neutral pH (~5.5–6.0). Concurrent use raises irritation risk.',
                timingProtocol: 'Optimal clinical split: Vitamin C every AM under SPF, Retinol in PM.'
            };
        }

        if (pair.has('niacinamide') && (pair.has('ha') || pair.has('ceramide'))) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'synergy',
                badgeLabel: 'SYNERGY (GREEN) • BARRIER AMPLIFICATION',
                scoreLabel: 'Score: 99/100 Synergy',
                score: 99,
                description: 'Niacinamide stimulates endogenous ceramide and filaggrin synthesis while Hyaluronic Acid and Ceramides bind water and seal lipid bilayers for superior barrier amplification.',
                timingProtocol: 'Safe and encouraged to layer together AM & PM (Hyaluronic Acid / Niacinamide first, sealed with Ceramides).'
            };
        }

        if (pair.has('vitc') && pair.has('ferulic')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'synergy',
                badgeLabel: 'GOLD-STANDARD SYNERGY (GREEN)',
                scoreLabel: 'Score: 98/100 Efficacy',
                score: 98,
                description: 'Ferulic Acid and Vitamin E stabilize L-Ascorbic Acid and boost photoprotection up to 8-fold against free radical damage.',
                timingProtocol: 'Safe to apply together in the same AM step prior to sunscreen.'
            };
        }

        if (pair.has('retinoid') && (pair.has('niacinamide') || pair.has('ceramide') || pair.has('ha'))) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'synergy',
                badgeLabel: 'BARRIER-BUFFERED SYNERGY (GREEN)',
                scoreLabel: 'Score: 95/100 Compatibility',
                score: 95,
                description: 'Niacinamide, Ceramides, and Hyaluronic Acid buffer retinoid-induced flaking and erythema without diminishing Vitamin A efficacy.',
                timingProtocol: 'Layer together in PM using the moisturizer-buffer ("Sandwich") method.'
            };
        }

        if (pair.has('azelaic') && (pair.has('niacinamide') || pair.has('ceramide') || pair.has('ha'))) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'synergy',
                badgeLabel: 'ANTI-INFLAMMATORY SYNERGY (GREEN)',
                scoreLabel: 'Score: 96/100 Compatibility',
                score: 96,
                description: 'Azelaic Acid pairs harmoniously with barrier-supporting ingredients to calm erythema, rosacea, and post-inflammatory marks.',
                timingProtocol: 'Safe for daily AM and/or PM layering prior to moisturizer.'
            };
        }

        if (pair.has('ceramide') && pair.has('ha')) {
            return {
                ingredientA: ingA,
                ingredientB: ingB,
                severity: 'synergy',
                badgeLabel: 'HYDRATION SEAL SYNERGY (GREEN)',
                scoreLabel: 'Score: 97/100 Efficacy',
                score: 97,
                description: 'Hyaluronic Acid draws water into the stratum corneum while Ceramides rebuild lipid mortar to lock hydration in and stop TEWL.',
                timingProtocol: 'Apply Hyaluronic Acid to damp skin, then seal immediately with Ceramides AM & PM.'
            };
        }

        return {
            ingredientA: ingA,
            ingredientB: ingB,
            severity: 'safe',
            badgeLabel: 'SAFE COMPATIBILITY',
            scoreLabel: 'Score: 90/100 Compatible',
            score: 90,
            description: 'No direct chemical oxidation, pH neutralization, or barrier destabilization detected between these two ingredients.',
            timingProtocol: 'Can be safely incorporated into your standard routine sequence.'
        };
    }

    function auditRoutineConflicts(routine) {
        const audits = [];
        function scan(period, steps) {
            const list = steps || [];
            for (let i = 0; i < list.length; i++) {
                for (let j = i + 1; j < list.length; j++) {
                    const res = checkIngredientConflict(list[i].actives, list[j].actives);
                    if (res.severity === 'conflict' || res.severity === 'caution') {
                        const kA = normalizeIngredientKey(list[i].actives);
                        const kB = normalizeIngredientKey(list[j].actives);
                        if (kA === kB && (kA === 'ceramide' || kA === 'ha' || kA === 'niacinamide')) continue;
                        audits.push({
                            period,
                            stepA: list[i].prod,
                            stepB: list[j].prod,
                            result: res
                        });
                    }
                }
            }
        }
        scan('AM', routine.am);
        scan('PM', routine.pm);
        return audits;
    }

    const INCI_DICTIONARY = [
        // Comedogenic (3-5)
        { pattern: 'isopropyl myristate', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — High pore-clogging ester; avoid on acne-prone skin.' },
        { pattern: 'isopropyl isostearate', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — Very high comedogenic risk.' },
        { pattern: 'myristyl myristate', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — Strongly comedogenic waxy ester.' },
        { pattern: 'wheat germ oil', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — Extremely pore-clogging plant oil.' },
        { pattern: 'algae extract', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — High comedogenic & acne-triggering potential.' },
        { pattern: 'sodium lauryl sulfate', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — Harsh stripping surfactant & comedogenic irritant.' },
        { pattern: 'laureth-4', category: 'comedogenic', comedogenicRating: 5, note: 'Rating 5/5 — High comedogenic emulsifier.' },
        { pattern: 'coconut oil', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — High lauric acid content clogs follicles.' },
        { pattern: 'cocos nucifera', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Coconut derivative with high pore-clogging risk.' },
        { pattern: 'cocoa butter', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Heavy occlusive prone to closed comedones.' },
        { pattern: 'theobroma cacao', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Cocoa seed butter; high comedogenicity.' },
        { pattern: 'ethylhexyl palmitate', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Emollient ester frequently triggering congestion.' },
        { pattern: 'isopropyl palmitate', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — High comedogenic emollient.' },
        { pattern: 'acetylated lanolin', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Heavy occlusive; high pore-clogging potential.' },
        { pattern: 'lauric acid', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Saturated fatty acid linked to clogged pores.' },
        { pattern: 'linseed oil', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — High comedogenic oil.' },
        { pattern: 'octyl palmitate', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Pore-clogging synthetic ester.' },
        { pattern: 'cetyl acetate', category: 'comedogenic', comedogenicRating: 4, note: 'Rating 4/5 — Comedogenic lanolin-type emollient.' },
        { pattern: 'myristic acid', category: 'comedogenic', comedogenicRating: 3, note: 'Rating 3/5 — Moderately comedogenic fatty acid.' },
        { pattern: 'butyl stearate', category: 'comedogenic', comedogenicRating: 3, note: 'Rating 3/5 — Moderately comedogenic emollient.' },
        { pattern: 'glyceryl stearate se', category: 'comedogenic', comedogenicRating: 3, note: 'Rating 3/5 — Self-emulsifying ester; moderate comedogenic risk.' },
        { pattern: 'marula oil', category: 'comedogenic', comedogenicRating: 3, note: 'Rating 3/5 — Rich oleic oil; may congest oily skin.' },
        { pattern: 'avocado oil', category: 'comedogenic', comedogenicRating: 3, note: 'Rating 3/5 — Moderate pore-clogging risk for acne-prone skin.' },

        // Allergens & Fragrances
        { pattern: 'parfum', category: 'allergen', comedogenicRating: 0, note: 'Synthetic fragrance blend — leading cause of contact dermatitis.' },
        { pattern: 'fragrance', category: 'allergen', comedogenicRating: 0, note: 'Undisclosed fragrance compounds — sensitizing risk.' },
        { pattern: 'limonene', category: 'allergen', comedogenicRating: 0, note: 'Oxidizing citrus terpene fragrance allergen.' },
        { pattern: 'linalool', category: 'allergen', comedogenicRating: 0, note: 'Volatile fragrance allergen; oxidizes on air exposure.' },
        { pattern: 'citronellol', category: 'allergen', comedogenicRating: 0, note: 'EU-flagged fragrance contact allergen.' },
        { pattern: 'geraniol', category: 'allergen', comedogenicRating: 0, note: 'Fragrance allergen capable of triggering facial erythema.' },
        { pattern: 'eugenol', category: 'allergen', comedogenicRating: 0, note: 'Aromatic clove-derived skin sensitizer.' },
        { pattern: 'essential oil', category: 'allergen', comedogenicRating: 0, note: 'Volatile aromatic plant oil; neuro-sensory irritant.' },
        { pattern: 'lavender oil', category: 'allergen', comedogenicRating: 0, note: 'Sensitizing essential oil containing linalool.' },
        { pattern: 'lavandula angustifolia', category: 'allergen', comedogenicRating: 0, note: 'Lavender botanical oil; potential contact irritant.' },
        { pattern: 'peppermint oil', category: 'allergen', comedogenicRating: 0, note: 'Menthol-rich oil triggering neuro-sensory stinging.' },
        { pattern: 'menthol', category: 'allergen', comedogenicRating: 0, note: 'Cooling counter-irritant; disrupts sensitive barriers.' },
        { pattern: 'alcohol denat', category: 'allergen', comedogenicRating: 0, note: 'Denatured ethanol — strips epidermal lipids and elevates TEWL.' },
        { pattern: 'cinnamal', category: 'allergen', comedogenicRating: 0, note: 'Strong fragrance contact allergen.' },

        // Barrier Lipids & Soothers
        { pattern: 'ceramide', category: 'barrier', comedogenicRating: 0, note: 'Biomimetic intercellular lipid restoring stratum corneum integrity.' },
        { pattern: 'cholesterol', category: 'barrier', comedogenicRating: 0, note: 'Essential component of the 3:1:1 epidermal barrier matrix.' },
        { pattern: 'phytosphingosine', category: 'barrier', comedogenicRating: 0, note: 'Natural ceramide precursor with antimicrobial barrier support.' },
        { pattern: 'squalane', category: 'barrier', comedogenicRating: 0, note: 'Non-comedogenic biomimetic hydrocarbon sealing hydration.' },
        { pattern: 'centella asiatica', category: 'barrier', comedogenicRating: 0, note: 'Botanical soothing erythema and accelerating healing.' },
        { pattern: 'madecassoside', category: 'barrier', comedogenicRating: 0, note: 'Purified Centella bioactive reducing inflammatory cytokines.' },
        { pattern: 'allantoin', category: 'barrier', comedogenicRating: 0, note: 'Clinical skin protectant softening rough texture.' },
        { pattern: 'bisabolol', category: 'barrier', comedogenicRating: 0, note: 'Chamomile-derived anti-inflammatory soothing molecule.' },
        { pattern: 'colloidal oatmeal', category: 'barrier', comedogenicRating: 0, note: 'Beta-glucan barrier protectant.' },

        // Beneficial Actives
        { pattern: 'niacinamide', category: 'active', comedogenicRating: 0, note: 'Vitamin B3 — boosts ceramides, balances sebum, brightens marks.' },
        { pattern: 'salicylic acid', category: 'active', comedogenicRating: 0, note: 'Oil-soluble BHA decongesting pores and calming acne.' },
        { pattern: 'azelaic acid', category: 'active', comedogenicRating: 0, note: 'Anti-inflammatory rosacea, acne, and pigment-fading active.' },
        { pattern: 'retinol', category: 'active', comedogenicRating: 0, note: 'Vitamin A retinoid accelerating cellular turnover and collagen.' },
        { pattern: 'retinal', category: 'active', comedogenicRating: 0, note: 'Fast-acting retinoid one step from retinoic acid.' },
        { pattern: 'adapalene', category: 'active', comedogenicRating: 0, note: 'Targeted retinoid normalizing follicular keratinization.' },
        { pattern: 'ascorbic acid', category: 'active', comedogenicRating: 0, note: 'Potent Vitamin C antioxidant brightening hyperpigmentation.' },
        { pattern: 'sodium ascorbyl', category: 'active', comedogenicRating: 0, note: 'Stabilized Vitamin C derivative with anti-acne synergy.' },
        { pattern: 'glycolic acid', category: 'active', comedogenicRating: 0, note: 'Small-molecule AHA resurfacing dull epidermal layers.' },
        { pattern: 'lactic acid', category: 'active', comedogenicRating: 0, note: 'Hydrating AHA exfoliant supporting NMF.' },
        { pattern: 'tranexamic acid', category: 'active', comedogenicRating: 0, note: 'Melasma & hyperpigmentation pathway inhibitor.' },
        { pattern: 'zinc pca', category: 'active', comedogenicRating: 0, note: 'Sebum-regulating trace mineral complex.' },
        { pattern: 'zinc oxide', category: 'active', comedogenicRating: 0, note: 'Broad-spectrum mineral UVA/UVB filter.' },
        { pattern: 'ferulic acid', category: 'active', comedogenicRating: 0, note: 'Plant antioxidant stabilizing Vitamins C & E.' },
        { pattern: 'copper tripeptide', category: 'active', comedogenicRating: 0, note: 'Signal peptide promoting wound repair & dermal remodeling.' },
        { pattern: 'peptide', category: 'active', comedogenicRating: 0, note: 'Amino-acid signaling molecule supporting firmness.' },
        { pattern: 'tocopherol', category: 'active', comedogenicRating: 1, note: 'Lipid-soluble Vitamin E antioxidant.' },
        { pattern: 'green tea', category: 'active', comedogenicRating: 0, note: 'EGCG polyphenol antioxidant.' },
        { pattern: 'camellia', category: 'active', comedogenicRating: 0, note: 'Polyphenol-rich Camellia antioxidant extract.' },

        // Humectants
        { pattern: 'glycerin', category: 'humectant', comedogenicRating: 0, note: 'Gold-standard humectant drawing moisture into stratum corneum.' },
        { pattern: 'hyaluronic acid', category: 'humectant', comedogenicRating: 0, note: 'Binds up to 1000x its weight in water for plumping.' },
        { pattern: 'sodium hyaluronate', category: 'humectant', comedogenicRating: 0, note: 'Low-molecular salt form of hyaluronic acid.' },
        { pattern: 'panthenol', category: 'humectant', comedogenicRating: 0, note: 'Pro-Vitamin B5 humectant calming and repairing barrier.' },
        { pattern: 'butylene glycol', category: 'humectant', comedogenicRating: 1, note: 'Lightweight humectant solvent improving penetration.' },
        { pattern: 'pentylene glycol', category: 'humectant', comedogenicRating: 0, note: 'Hydrating antimicrobial solvent.' },
        { pattern: 'sodium pca', category: 'humectant', comedogenicRating: 0, note: 'Natural Moisturizing Factor (NMF) component.' },
        { pattern: 'urea', category: 'humectant', comedogenicRating: 0, note: 'Dual humectant and gentle keratolytic NMF.' },
        { pattern: 'beta-glucan', category: 'humectant', comedogenicRating: 0, note: 'Deep soothing polysaccharide humectant.' }
    ];

    function parseINCIList(rawInput) {
        const tokens = (rawInput || '')
            .split(/[,;\n]+/)
            .map(s => s.trim())
            .filter(Boolean);

        const barrierLipids = [];
        const beneficialActives = [];
        const humectants = [];
        const comedogenicFlags = [];
        const allergenFlags = [];
        const neutralIngredients = [];

        tokens.forEach(raw => {
            const lower = raw.toLowerCase();
            const match = INCI_DICTIONARY.find(entry => lower.includes(entry.pattern));

            if (match) {
                const parsed = {
                    raw,
                    category: match.category,
                    comedogenicRating: match.comedogenicRating,
                    note: match.note,
                    isFlagged: match.category === 'comedogenic' || match.category === 'allergen'
                };
                if (match.category === 'comedogenic' && match.comedogenicRating >= 3) {
                    comedogenicFlags.push(parsed);
                } else if (match.category === 'allergen') {
                    allergenFlags.push(parsed);
                } else if (match.category === 'barrier') {
                    barrierLipids.push(parsed);
                } else if (match.category === 'active') {
                    beneficialActives.push(parsed);
                } else if (match.category === 'humectant') {
                    humectants.push(parsed);
                }
            } else {
                neutralIngredients.push({
                    raw,
                    category: 'base',
                    comedogenicRating: 0,
                    note: 'Formulation vehicle, solvent, or stabilizer.',
                    isFlagged: false
                });
            }
        });

        let safetyScore = 92;
        safetyScore -= comedogenicFlags.reduce((acc, item) => acc + item.comedogenicRating * 4, 0);
        safetyScore -= allergenFlags.length * 14;
        safetyScore += Math.min(8, (barrierLipids.length + beneficialActives.length) * 2);
        safetyScore = Math.max(15, Math.min(100, safetyScore));

        let verdict = 'Clean & Barrier-Compatible Formulation';
        if (comedogenicFlags.length > 0 && allergenFlags.length > 0) {
            verdict = `Caution: ${comedogenicFlags.length} Comedogenic (3–5) & ${allergenFlags.length} Fragrance/Allergen Flag(s)`;
        } else if (comedogenicFlags.length > 0) {
            verdict = `Comedogenic Alert: ${comedogenicFlags.length} Pore-Clogging Ingredient(s) Detected`;
        } else if (allergenFlags.length > 0) {
            verdict = `Sensitivity Alert: ${allergenFlags.length} Fragrance/Allergen Flag(s) Detected`;
        } else if (barrierLipids.length + beneficialActives.length >= 3) {
            verdict = 'Clinical-Grade Bioactive & Fragrance-Free Formula';
        }

        return {
            totalCount: tokens.length,
            safetyScore,
            verdict,
            barrierLipids,
            beneficialActives,
            humectants,
            comedogenicFlags,
            allergenFlags,
            neutralIngredients
        };
    }

    function calculatePAOStatus(openedDate, paoMonths) {
        const start = new Date(openedDate + 'T00:00:00');
        const validStart = isNaN(start.getTime()) ? new Date() : start;

        const expiry = new Date(validStart.getTime());
        expiry.setMonth(expiry.getMonth() + (parseInt(paoMonths, 10) || 6));

        const now = new Date();
        const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());

        const msPerDay = 1000 * 60 * 60 * 24;
        const totalDays = Math.max(1, Math.round((expiry.getTime() - validStart.getTime()) / msPerDay));
        const daysRemaining = Math.round((expiry.getTime() - todayMidnight.getTime()) / msPerDay);
        const percentRemaining = Math.max(0, Math.min(100, Math.round((daysRemaining / totalDays) * 100)));

        let status = 'ok';
        let label = '';

        if (daysRemaining <= 0) {
            status = 'expired';
            label = `Expired ${Math.abs(daysRemaining)}d ago`;
        } else if (daysRemaining <= 30) {
            status = 'warn';
            label = `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} left`;
        } else {
            status = 'ok';
            const monthsLeft = Math.floor(daysRemaining / 30);
            const remDays = daysRemaining % 30;
            label = monthsLeft > 0 ? `${monthsLeft}m ${remDays}d left` : `${daysRemaining}d left`;
        }

        return {
            expiryDate: expiry.toISOString().split('T')[0],
            daysRemaining,
            totalDays,
            percentRemaining,
            status,
            label
        };
    }

    function calculateDashboardMetrics(profile) {
        let hydration = 72;
        if ((profile.barrier || '').includes('Dehydrated') || (profile.barrier || '').includes('Compromised')) hydration -= 16;
        if ((profile.barrier || '').includes('Inflamed')) hydration -= 26;
        if ((profile.climate || '').includes('Arid') || (profile.climate || '').includes('Cold')) hydration -= 8;
        if (profile.skinType === 'Dry') hydration -= 10;
        if (profile.skinType === 'Oily') hydration += 6;
        if ((profile.sleep || '').includes('< 6')) hydration -= 5;
        hydration = Math.max(25, Math.min(96, hydration));

        const sensitivityScore =
            profile.sensitivity === 'Low' ? 30 : profile.sensitivity === 'Moderate' ? 62 : 90;

        let uvRiskScore = 45;
        let uvRiskLabel = 'Low UV Load';
        if ((profile.uv || '').includes('Moderate')) {
            uvRiskScore = 70;
            uvRiskLabel = 'Moderate UV Risk';
        } else if ((profile.uv || '').includes('High')) {
            uvRiskScore = 92;
            uvRiskLabel = 'High Photo-Stress';
        }
        if ((profile.concerns || []).includes('Hyperpigmentation')) {
            uvRiskScore = Math.min(96, uvRiskScore + 10);
        }

        const barrierResilience = Math.max(
            22,
            Math.min(98, Math.round((hydration + (100 - sensitivityScore)) / 2 + ((profile.stress || '').includes('High') ? -6 : 4)))
        );

        const concernsText =
            profile.concerns && profile.concerns.length > 0
                ? profile.concerns.slice(0, 2).join(' & ')
                : 'Preventative Longevity';

        const summaryHeadline = `${profile.skinType} Profile | ${profile.barrier} | ${concernsText} Focus`;
        const summaryBody = `Evaluated under ${profile.climate} conditions with ${(profile.sensitivity || 'moderate').toLowerCase()} reactivity and ${profile.budget} formulation preferences. Protocol prioritizes pH 5.5 lipid homeostasis${
            profile.allergies && profile.allergies.length > 0
                ? ` while strictly excluding ${profile.allergies.join(', ')}`
                : ''
        }.`;

        const directives = [];

        if ((profile.barrier || '').includes('Compromised') || (profile.barrier || '').includes('Inflamed') || hydration < 60) {
            directives.push({
                title: 'Lipid Mantle Restoration',
                detail: 'Prioritize 3:1:1 biomimetic ceramides, cholesterol, and squalane to halt transepidermal water loss (TEWL).'
            });
        } else {
            directives.push({
                title: 'Acid Mantle Preservation',
                detail: 'Maintain pH 5.5 amino-acid cleansing to preserve commensal microbiome balance.'
            });
        }

        if ((profile.concerns || []).includes('Acne & Blemishes') || (profile.concerns || []).includes('Enlarged Pores')) {
            directives.push({
                title: 'Non-Comedogenic Follicular Clearance',
                detail: profile.sensitivity === 'High / Rosacea'
                    ? 'Use gentle 10–15% Azelaic Acid & Zinc PCA instead of harsh stripping acids to calm breakouts.'
                    : 'Deploy oil-soluble 2% Salicylic Acid (BHA) or Niacinamide on alternate evenings to clear closed comedones.'
            });
        }

        if ((profile.concerns || []).includes('Hyperpigmentation') || (profile.concerns || []).includes('Dullness')) {
            directives.push({
                title: 'Tyrosinase & Melanin Inhibition',
                detail: profile.sensitivity === 'High / Rosacea'
                    ? 'Pair 5–10% Niacinamide with Azelaic Acid to brighten post-inflammatory marks without low-pH stinging.'
                    : 'Combine stabilized AM Antioxidants (Vitamin C / Niacinamide) with tinted iron-oxide SPF.'
            });
        }

        if ((profile.concerns || []).includes('Fine Lines & Aging')) {
            directives.push({
                title: 'Dermal Collagen Signaling',
                detail: 'Introduce encapsulated Retinaldehyde or buffered Retinol 2–3x weekly paired with ceramides.'
            });
        }

        directives.push({
            title: 'Broad-Spectrum Photoprotection',
            detail: `Daily SPF 46–50+ (${profile.uv}) to prevent photo-aging, cortisol barrier breakdown, and pigment rebound.`
        });

        return {
            hydrationIndex: hydration,
            sensitivityScore,
            sensitivityLabel: profile.sensitivity,
            uvRiskScore,
            uvRiskLabel,
            barrierResilience,
            summaryHeadline,
            summaryBody,
            directives
        };
    }

    global.SkinWiseEngine = {
        PRODUCT_DATABASE,
        isProductSafeForProfile,
        scoreProductForProfile,
        generateRoutine,
        buildPrescriptionRoutine,
        checkIngredientConflict,
        auditRoutineConflicts,
        parseINCIList,
        calculatePAOStatus,
        calculateDashboardMetrics
    };
})(window);
