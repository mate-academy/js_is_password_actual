'use strict';

describe(`Function 'isPasswordActual':`, () => {
  const isPasswordActual = require('./isPasswordActual');
  const RealDate = Date;
  const fixedDate = new RealDate(2021, 5, 10);

  beforeEach(() => {
    global.Date = class extends RealDate {
      constructor(...args) {
        super(...(args.length ? args : [fixedDate.getTime()]));
      }

      static now() {
        return fixedDate.getTime();
      }
    };
  });

  afterEach(() => {
    global.Date = RealDate;
  });

  it('should be declared', () => {
    expect(isPasswordActual).toBeInstanceOf(Function);
  });

  it('should return a string', () => {
    const result = isPasswordActual(2021, 6, 1);

    expect(typeof result).toBe('string');
  });

  it('should handle the first example', () => {
    expect(isPasswordActual(2020, 6, 9)).toBe(
      'Immediately change the password!',
    );
  });

  it('should handle the second example', () => {
    expect(isPasswordActual(2021, 6, 1)).toBe('Password is actual.');
  });

  it('should handle the third example', () => {
    expect(isPasswordActual(2021, 5, 1)).toBe(
      'You should change your password.',
    );
  });

  it('should return actual message if password was changed today', () => {
    expect(isPasswordActual(2021, 6, 10)).toBe('Password is actual.');
  });

  it('should return actual message if 30 days have passed', () => {
    expect(isPasswordActual(2021, 5, 11)).toBe('Password is actual.');
  });

  it('should ask to change password if 31 days have passed', () => {
    expect(isPasswordActual(2021, 5, 10)).toBe(
      'You should change your password.',
    );
  });

  it('should ask to change password if 60 days have passed', () => {
    expect(isPasswordActual(2021, 4, 11)).toBe(
      'You should change your password.',
    );
  });

  it('should immediately ask to change password if 61 days have passed', () => {
    expect(isPasswordActual(2021, 4, 10)).toBe(
      'Immediately change the password!',
    );
  });
});
