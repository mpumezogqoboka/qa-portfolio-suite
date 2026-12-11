export interface ContactData {
  name: string;
  email: string;
  message: string;
}

export const validUser: ContactData = {
  name: 'Alex Tester',
  email: 'test@example.com',
  message: 'Lets work together',
};

export const invalidEmails = ['alex', 'alex@', '@exmple.com', 'alex@example'];
