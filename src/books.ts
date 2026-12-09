import history from "./assets/history.jpg";
import pacific from "./assets/pacific.jpg";
import sails from "./assets/sails.jpg";
import whaleCover from "./assets/whale-card.png";
import whaleDetail from "./assets/whale-detail.png";

export const books = [
  {
    slug: "the-man-and-the-whale",
    title: "The Man & The Whale",
    description: "This is a super interesting book about a man and a whale that became best friends during the summer of 1957.",
    excerpt: "This is a super interesting book about a man and a whale that became best friends during the summer of 1957...",
    cover: whaleCover,
    detailImage: whaleDetail,
    alt: "A swimmer beside a whale",
    price: "50",
    binding: "Hardback",
  },
  {
    slug: "the-history-of-sailing",
    title: "The History of Sailing",
    description: "Deep dive into the first 100 years of sailing, what the boats looked like and who created them.",
    excerpt: "Deep dive into the first 100 years of sailing, what the boats looked like and who created them. It all starts during...",
    cover: history,
    detailImage: history,
    alt: "A historic sailing ship at sunset",
    price: "65",
    binding: "Paperback",
  },
  {
    slug: "crossing-the-pacific",
    title: "Crossing The Pacific",
    description: "Here’s a story about an old man who decides to leave everything behind, except his dog, of course, and fulfill his dream of sailing to Tahiti.",
    excerpt: "Here’s a story about an old man who decides to leave everything behind, except his dog, of course, and fulfill...",
    cover: pacific,
    detailImage: pacific,
    alt: "A sailboat crossing blue water",
    price: "125",
    binding: "Hardback",
  },
  {
    slug: "all-about-sails",
    title: "All about sails",
    description: "Ever wanted to know literally anything about sails? It’ll be in this book! You’ll learn about the history, the manufacturing, all the different kinds of sails, and much more.",
    excerpt: "Ever wanted to know literally anything about sails? It’ll be in this book! You’ll learn about the history, the manufac...",
    cover: sails,
    detailImage: sails,
    alt: "Sails raised on a boat",
    price: "18",
    binding: "Paperback",
  },
];

export type Book = (typeof books)[number];

export function bookRoute(book: Book) {
  return `#/books/${book.slug}`;
}
