import mongoose from "mongoose";
import { connectDB } from "./config/db.js";
import foodModel from "./models/foodModel.js";
import 'dotenv/config'

const food_list = [
    {
        food_id: 1,
        food_name: "Greek salad",
        food_image: "food_1",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Salad",
        restaurant: "Zomato Kitchen"
    },
    {
        food_id: 2,
        food_name: "Veg salad",
        food_image: "food_2",
        food_price: 99,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Salad",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 3,
        food_name: "Clover Salad",
        food_image: "food_3",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Salad",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 4,
        food_name: "Chicken Salad",
        food_image: "food_4",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Salad",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 5,
        food_name: "Lasagna Rolls",
        food_image: "food_5",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Rolls",
        restaurant: "Pizza Hut"
    }, {
        food_id: 6,
        food_name: "Peri Peri Rolls",
        food_image: "food_6",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Rolls",
        restaurant: "Pizza Hut"
    }, {
        food_id: 7,
        food_name: "Chicken Rolls",
        food_image: "food_7",
        food_price: 249,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Rolls",
        restaurant: "Pizza Hut"
    }, {
        food_id: 8,
        food_name: "Veg Rolls",
        food_image: "food_8",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Rolls",
        restaurant: "Pizza Hut"
    }, {
        food_id: 9,
        food_name: "Ripple Ice Cream",
        food_image: "food_9",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Deserts",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 10,
        food_name: "Fruit Ice Cream",
        food_image: "food_10",
        food_price: 99,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Deserts",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 11,
        food_name: "Jar Ice Cream",
        food_image: "food_11",
        food_price: 249,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Deserts",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 12,
        food_name: "Vanilla Ice Cream",
        food_image: "food_12",
        food_price: 129,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Deserts",
        restaurant: "Sweet Tooth Bakery"
    },
    {
        food_id: 13,
        food_name: "Chicken Sandwich",
        food_image: "food_13",
        food_price: 249,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Sandwich",
        restaurant: "Zomato Kitchen"
    },
    {
        food_id: 14,
        food_name: "Vegan Sandwich",
        food_image: "food_14",
        food_price: 189,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Sandwich",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 15,
        food_name: "Grilled Sandwich",
        food_image: "food_15",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Sandwich",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 16,
        food_name: "Bread Sandwich",
        food_image: "food_16",
        food_price: 99,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Sandwich",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 17,
        food_name: "Cup Cake",
        food_image: "food_17",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Cake",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 18,
        food_name: "Vegan Cake",
        food_image: "food_18",
        food_price: 129,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Cake",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 19,
        food_name: "Butterscotch Cake",
        food_image: "food_19",
        food_price: 299,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Cake",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 20,
        food_name: "Sliced Cake",
        food_image: "food_20",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Cake",
        restaurant: "Sweet Tooth Bakery"
    }, {
        food_id: 21,
        food_name: "Garlic Mushroom ",
        food_image: "food_21",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pure Veg",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 22,
        food_name: "Fried Cauliflower",
        food_image: "food_22",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pure Veg",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 23,
        food_name: "Mix Veg Pulao",
        food_image: "food_23",
        food_price: 99,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pure Veg",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 24,
        food_name: "Rice Zucchini",
        food_image: "food_24",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pure Veg",
        restaurant: "Healthy Bowls"
    },
    {
        food_id: 25,
        food_name: "Cheese Pasta",
        food_image: "food_25",
        food_price: 199,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pasta",
        restaurant: "Pizza Hut"
    },
    {
        food_id: 26,
        food_name: "Tomato Pasta",
        food_image: "food_26",
        food_price: 189,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pasta",
        restaurant: "Pizza Hut"
    }, {
        food_id: 27,
        food_name: "Creamy Pasta",
        food_image: "food_27",
        food_price: 249,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pasta",
        restaurant: "Pizza Hut"
    }, {
        food_id: 28,
        food_name: "Chicken Pasta",
        food_image: "food_28",
        food_price: 299,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Pasta",
        restaurant: "Pizza Hut"
    }, {
        food_id: 29,
        food_name: "Buttter Noodles",
        food_image: "food_29",
        food_price: 149,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Noodles",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 30,
        food_name: "Veg Noodles",
        food_image: "food_30",
        food_price: 129,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Noodles",
        restaurant: "Healthy Bowls"
    }, {
        food_id: 31,
        food_name: "Somen Noodles",
        food_image: "food_31",
        food_price: 249,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Noodles",
        restaurant: "Zomato Kitchen"
    }, {
        food_id: 32,
        food_name: "Cooked Noodles",
        food_image: "food_32",
        food_price: 159,
        food_desc: "Food provides essential nutrients for overall health and well-being",
        food_category: "Noodles",
        restaurant: "Zomato Kitchen"
    }
];

const seedDB = async () => {
    try {
        await connectDB();
        await foodModel.deleteMany({});
        await foodModel.insertMany(food_list);
        console.log("Database Seeded Successfully!");
        process.exit();
    } catch (error) {
        console.log("Error seeding database:", error);
        process.exit(1);
    }
}

seedDB();
