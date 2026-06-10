const expect = require('chai').expect;
const Mortgage = require('../../src/js/lib/mortgage');

describe('Mortgage Calculator', () =>
{
    let mortgage = null;

    beforeEach(() =>
    {
        mortgage = new Mortgage(50000, 7, 15, 2);
    });

    it('should make a Mortgage object', () =>
    {
        expect(mortgage).to.not.be.undefined;
        expect(mortgage).to.be.an.instanceof(Mortgage);
    });

    it('should have a monthlyPayment function', () =>
    {
        expect(mortgage.monthlyPayment).to.exist;
    });

    it('should return a value when monthlyPayment is called with valid inputs', () =>
    {
        expect(mortgage.monthlyPayment()).to.not.be.undefined;
    });

    it('should calculate the correct monthly payment for known values', () =>
    {
        expect(mortgage.monthlyPayment()).to.equal(2718.57);
    });
});