'use strict';

describe("Function 'isPasswordActual':", () => {
  const isPasswordActual = require('./isPasswordActual');
  const MS_PER_DAY = 24 * 60 * 60 * 1000;
  const NOW = new Date(Date.UTC(2021, 5, 10));
  const RealDate = global.Date;

  const getDatePartsDaysAgo = (baseDate, daysAgo) => {
    const target = new RealDate(baseDate.getTime() - daysAgo * MS_PER_DAY);

    return {
      year: target.getUTCFullYear(),
      month: target.getUTCMonth() + 1,
      date: target.getUTCDate(),
    };
  };

  beforeEach(() => {
    class MockDate extends RealDate {
      constructor(...args) {
        if (args.length === 0) {
          super(NOW.getTime());
        } else {
          super(...args);
        }
      }

      static now() {
        return NOW.getTime();
      }
    }

    global.Date = MockDate;
  });

  afterEach(() => {
    global.Date = RealDate;
  });

  it('should be declared', () => {
    expect(isPasswordActual).toBeInstanceOf(Function);
  });

  it('should return a string', () => {
    const { year, month, date } = getDatePartsDaysAgo(NOW, 365);

    expect(typeof isPasswordActual(year, month, date)).toBe('string');
  });

  it('should say password is actual if changed today or 30 days ago', () => {
    const today = getDatePartsDaysAgo(NOW, 0);
    const thirtyDaysAgo = getDatePartsDaysAgo(NOW, 30);

    expect(isPasswordActual(today.year, today.month, today.date)).toBe(
      'Password is actual.',
    );

    expect(
      isPasswordActual(
        thirtyDaysAgo.year,
        thirtyDaysAgo.month,
        thirtyDaysAgo.date,
      ),
    ).toBe('Password is actual.');
  });

  it(
    'should ask to change the password if was changed 31 or 60 ' + 'days ago',
    () => {
      const thirtyOneDaysAgo = getDatePartsDaysAgo(NOW, 31);
      const sixtyDaysAgo = getDatePartsDaysAgo(NOW, 60);

      expect(
        isPasswordActual(
          thirtyOneDaysAgo.year,
          thirtyOneDaysAgo.month,
          thirtyOneDaysAgo.date,
        ),
      ).toBe('You should change your password.');

      expect(
        isPasswordActual(
          sixtyDaysAgo.year,
          sixtyDaysAgo.month,
          sixtyDaysAgo.date,
        ),
      ).toBe('You should change your password.');
    },
  );

  it('should ask to change the password if was changed 61 days ago', () => {
    const sixtyOneDaysAgo = getDatePartsDaysAgo(NOW, 61);

    expect(
      isPasswordActual(
        sixtyOneDaysAgo.year,
        sixtyOneDaysAgo.month,
        sixtyOneDaysAgo.date,
      ),
    ).toBe('Immediately change the password!');
  });
});
