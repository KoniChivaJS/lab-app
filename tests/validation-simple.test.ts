import { expect } from 'chai';
import { Validation } from '../src/validation';

describe('Validation Class - Simple Tests', () => {
  describe('validateBook() method', () => {
    it('should validate correct book data', () => {
      const result = Validation.validateBook('Harry Potter', 'J.K. Rowling', '1997');
      
      expect(result.isValid).to.be.true;
      expect(result.errors).to.be.empty;
    });

    it('should reject book with empty title', () => {
      const result = Validation.validateBook('', 'J.K. Rowling', '1997');
      
      expect(result.isValid).to.be.false;
      expect(result.errors).to.include('Назва книги обов\'язкова');
    });

    it('should reject book with invalid year', () => {
      const result = Validation.validateBook('Harry Potter', 'J.K. Rowling', 'abc');
      
      expect(result.isValid).to.be.false;
      expect(result.errors).to.include('Рік видання має бути чотиризначним числом');
    });
  });
});