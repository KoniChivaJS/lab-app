import { expect } from 'chai';
import { Book } from '../src/models';

class MockLibrary<T extends { id: string }> {
  private items: T[] = [];

  add(item: T): void {
    this.items.push(item);
  }

  remove(id: string): boolean {
    const initialLength = this.items.length;
    this.items = this.items.filter(item => item.id !== id);
    return initialLength !== this.items.length;
  }

  find(predicate: (item: T) => boolean): T | undefined {
    return this.items.find(predicate);
  }

  findAll(predicate?: (item: T) => boolean): T[] {
    if (!predicate) return [...this.items];
    return this.items.filter(predicate);
  }

  getById(id: string): T | undefined {
    return this.items.find(item => item.id === id);
  }

  count(): number {
    return this.items.length;
  }

  clear(): void {
    this.items = [];
  }
}

describe('Mock Library Class - Simple Tests', () => {
  let library: MockLibrary<Book>;

  beforeEach(() => {
    library = new MockLibrary<Book>();
  });

  afterEach(() => {
    library.clear();
  });

  describe('add() method', () => {
    it('should add one book to the library', () => {
      const book = new Book('1', 'Test Book', 'Author', 2023);
      
      library.add(book);
      
      expect(library.count()).to.equal(1);
    });

    it('should add multiple books to the library', () => {
      const book1 = new Book('1', 'Book 1', 'Author 1', 2023);
      const book2 = new Book('2', 'Book 2', 'Author 2', 2024);
      
      library.add(book1);
      library.add(book2);
      
      expect(library.count()).to.equal(2);
    });

    it('should store correct book information', () => {
      const book = new Book('123', 'JavaScript Guide', 'John Doe', 2023);
      
      library.add(book);
      const storedBook = library.getById('123');
      
      expect(storedBook?.title).to.equal('JavaScript Guide');
      expect(storedBook?.author).to.equal('John Doe');
      expect(storedBook?.year).to.equal(2023);
    });
  });

  describe('remove() method', () => {
    it('should remove book by id', () => {
      const book1 = new Book('1', 'Book 1', 'Author 1', 2023);
      const book2 = new Book('2', 'Book 2', 'Author 2', 2024);
      
      library.add(book1);
      library.add(book2);
      
      const removed = library.remove('1');
      
      expect(removed).to.be.true;
      expect(library.count()).to.equal(1);
      expect(library.getById('1')).to.be.undefined;
    });
  });

  describe('find() method', () => {
    it('should find books by author', () => {
      const book1 = new Book('1', 'Book 1', 'Stephen King', 2020);
      const book2 = new Book('2', 'Book 2', 'J.K. Rowling', 2021);
      
      library.add(book1);
      library.add(book2);
      
      const kingBooks = library.findAll(b => b.author === 'Stephen King');
      
      expect(kingBooks).to.have.lengthOf(1);
      expect(kingBooks[0].title).to.equal('Book 1');
    });
  });
});