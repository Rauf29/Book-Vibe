import { IBook } from "@/types/books";
import booksData from "../../public/booksData.json";

const books = booksData as IBook[];

export async function getBooks(): Promise<IBook[]> {
  return books;
}

export async function getBookById(id: number): Promise<IBook | undefined> {
  return books.find((book) => book.bookId === id);
}
