const createCompany = require("../utils/companyGenerator");

const googleQuestions = require("./questions/google");
const amazonQuestions = require("./questions/amazon");
const metaQuestions = require("./questions/meta");
const microsoftQuestions = require("./questions/microsoft");
const netflixQuestions = require("./questions/netflix");
const appleQuestions = require("./questions/apple");
const stripeQuestions = require("./questions/stripe");
const flipkartQuestions = require("./questions/flipkart");
const adobeQuestions = require("./questions/adobe");
const razorpayQuestions = require("./questions/razorpay");
const zomatoQuestions = require("./questions/zomato");
const tcsQuestions = require("./questions/tcs");

const companies = {

  google: createCompany(
    "Google",
    "Software Engineer L4",
    googleQuestions,
    {
      expert: "Focus on writing clean code and optimizing complexity.",
      insight: "Google interviews emphasize strong problem solving and edge case handling."
    }
  ),

  amazon: createCompany(
    "Amazon",
    "Software Engineer",
    amazonQuestions,
    {
      expert: "Practice writing optimal solutions and explain trade-offs.",
      insight: "Amazon often asks graph, heap, and dynamic programming questions."
    }
  ),

  meta: createCompany(
    "Meta",
    "Software Engineer",
    metaQuestions,
    {
      expert: "Be comfortable with trees and graph traversal.",
      insight: "Meta interviews frequently test BFS, DFS, and system design thinking."
    }
  ),

  microsoft: createCompany(
    "Microsoft",
    "Software Engineer",
    microsoftQuestions,
    {
      expert: "Write clean readable code and communicate clearly.",
      insight: "Microsoft favors strong fundamentals and tree/graph problems."
    }
  ),

  netflix: createCompany(
    "Netflix",
    "Backend Engineer",
    netflixQuestions,
    {
      expert: "Focus on algorithm efficiency and scalability thinking.",
      insight: "Expect strong emphasis on system design and optimization."
    }
  ),

  apple: createCompany(
    "Apple",
    "Software Engineer",
    appleQuestions,
    {
      expert: "Practice array and tree problems thoroughly.",
      insight: "Apple interviews often combine algorithmic and practical coding tasks."
    }
  ),

  stripe: createCompany(
    "Stripe",
    "Backend Engineer",
    stripeQuestions,
    {
      expert: "Focus on data structures and problem decomposition.",
      insight: "Stripe interviews emphasize clean coding and correctness."
    }
  ),

  flipkart: createCompany(
    "Flipkart",
    "Software Engineer",
    flipkartQuestions,
    {
      expert: "Practice graph and heap based problems.",
      insight: "Flipkart commonly tests real-world algorithm applications."
    }
  ),

  adobe: createCompany(
    "Adobe",
    "Software Engineer",
    adobeQuestions,
    {
      expert: "Understand recursion and tree traversal well.",
      insight: "Adobe interviews often include dynamic programming and trees."
    }
  ),

  razorpay: createCompany(
    "Razorpay",
    "Backend Engineer",
    razorpayQuestions,
    {
      expert: "Practice hash maps and heap based problems.",
      insight: "Razorpay focuses on problem solving speed and correctness."
    }
  ),

  zomato: createCompany(
    "Zomato",
    "Software Engineer",
    zomatoQuestions,
    {
      expert: "Practice arrays, graphs, and greedy algorithms.",
      insight: "Zomato interviews often combine algorithmic and practical coding."
    }
  ),

  tcs: createCompany(
    "TCS",
    "Software Engineer",
    tcsQuestions,
    {
      expert: "Focus on fundamentals of arrays, strings, and sorting.",
      insight: "TCS interviews emphasize coding basics and logical thinking."
    }
  )

};

module.exports = companies;