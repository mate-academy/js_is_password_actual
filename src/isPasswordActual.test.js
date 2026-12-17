'use strict';

describe(`Function 'isPasswordActual':`, () => {
  const isPasswordActual = require('./isPasswordActual');
  const date = new Date(Date.now());
  const today = {
    year: date.getFullYear(),
    month: date.getMonth() + 1,
    date: date.getDate(),
  };

  it(`should be declared`, () => {
    expect(isPasswordActual).toBeInstanceOf(Function);
  });

  it(`should return a string`, () => {
    const result = isPasswordActual(today.year, today.month, today.date);

    expect(typeof result).toBe('string');
  });

  it(`should confirm the password is actual after 27 days`, () => {
    const changedDate = new Date();

    changedDate.setDate(changedDate.getDate() - 27);

    const result = isPasswordActual(
      changedDate.getFullYear(),
      changedDate.getMonth() + 1,
      changedDate.getDate(),
    );

    expect(result).toBe('Password is actual.');
  });

  it(`should confirm the password is actual after 30 days`, () => {
    const changedDate = new Date();

    changedDate.setDate(changedDate.getDate() - 30);

    const result = isPasswordActual(
      changedDate.getFullYear(),
      changedDate.getMonth() + 1,
      changedDate.getDate(),
    );

    expect(result).toBe('Password is actual.');
  });

  it(`should suggest changing the password after 45 days`, () => {
    const changedDate = new Date();

    changedDate.setDate(changedDate.getDate() - 45);

    const result = isPasswordActual(
      changedDate.getFullYear(),
      changedDate.getMonth() + 1,
      changedDate.getDate(),
    );

    expect(result).toBe('You should change your password.');
  });

  it(`should suggest changing the password after 60 days`, () => {
    const changedDate = new Date();

    changedDate.setDate(changedDate.getDate() - 60);

    const result = isPasswordActual(
      changedDate.getFullYear(),
      changedDate.getMonth() + 1,
      changedDate.getDate(),
    );

    expect(result).toBe('You should change your password.');
  });

  it(`should require an immediate password change after 75 days`, () => {
    const changedDate = new Date();

    changedDate.setDate(changedDate.getDate() - 75);

    const result = isPasswordActual(
      changedDate.getFullYear(),
      changedDate.getMonth() + 1,
      changedDate.getDate(),
    );

    expect(result).toBe('Immediately change the password!');
  });

  it(`should require an immediate password change after one year`, () => {
    const result = isPasswordActual(today.year - 1, today.month, today.date);

    expect(result).toBe('Immediately change the password!');
  });
});
