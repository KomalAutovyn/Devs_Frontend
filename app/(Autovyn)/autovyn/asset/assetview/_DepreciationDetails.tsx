import React from 'react';
import ChartCard from './_chartcard';

const DepreciationDetails = ({ asset, method }) => {

    const depreciationDetails = calculateDepreciation(asset, method); // Start from 2024
    console.log(depreciationDetails, "skjsjssjsjsjsj")
    return (
        <div className='w-full'>
            <div className='items-center justify-center text-center'>
                <h2 className='font-bold uppercase'>{method} Depreciation Schedule</h2>
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50 dark:bg-primary dark:bg-opacity-10">
                        <tr>
                            <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-ellipsis whitespace-nowrap">Year</th>
                            <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-ellipsis whitespace-nowrap">Annual Depreciation</th>
                            <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-ellipsis whitespace-nowrap">Accumulated Depreciation</th>
                            <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-ellipsis whitespace-nowrap">Gross Value</th>
                            <th className="px-2 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider text-ellipsis whitespace-nowrap ">Book Value</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200 dark:bg-primary dark:bg-opacity-10">
                        {depreciationDetails?.depreciationSchedule.map((item, index) => (
                            <tr key={index}>
                                <td className="px-2 py-1 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{item.year}</td>
                                <td className="px-2 py-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.annualDepreciation}</td>
                                <td className="px-2 py-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.accumulatedDepreciation}</td>
                                <td className="px-2 py-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.GrossValue}</td>
                                <td className="px-2 py-1 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400">{item.bookValue}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>

            </div>
            <div className="mt-4">
                <p><strong>Depreciation Method:</strong> {depreciationDetails?.method}</p>
                <p><strong>Depreciation Rate:</strong> {depreciationDetails?.rate}%</p>
                <p><strong>Accumulated Depreciation:</strong> {depreciationDetails?.accumulatedDepreciation}</p>
                <p><strong>Current Book Value:</strong> {depreciationDetails?.bookValue}</p>
                <p><strong>Gross Value:</strong> {depreciationDetails?.GrossValue}</p>
            </div>
            {/* {depreciationDetails &&
                <ChartCard data={depreciationDetails?.depreciationSchedule} title={method} height={"h-80"} />
            } */}
        </div>
    );
};

export default DepreciationDetails;
function calculateDepreciation(asset, method) {
    const { purchasePrice, residualValue, usefulLife, unitsProduced, totalUnits, purchaseDate } = asset;
    const startYear = new Date(purchaseDate).getFullYear();
    let depreciationDetails = {};

    switch (method) {
        case 'Straight Line':
            depreciationDetails = calculateStraightLineDepreciation(purchasePrice, residualValue, usefulLife, startYear);
            break;

        case 'Double Declining Balance':
            depreciationDetails = calculateDoubleDecliningBalance(purchasePrice, residualValue, usefulLife, startYear);
            break;

        case 'Units of Production':
            depreciationDetails = calculateUnitsOfProductionDepreciation(purchasePrice, residualValue, unitsProduced, totalUnits, startYear);
            break;

        case 'Sum of the Years\' Digits':
            depreciationDetails = calculateSumOfYearsDigitsDepreciation(purchasePrice, residualValue, usefulLife, startYear);
            break;
        case 'Written Down Value (WDV)':
            depreciationDetails = calculateWrittenDownValueDepreciation(purchasePrice, residualValue, usefulLife, startYear);
            break;

        default:
            throw new Error('Invalid depreciation method');
    }

    return depreciationDetails;
}
function calculateWrittenDownValueDepreciation(purchasePrice, residualValue, usefulLife, startYear) {
    try {
        const rate = 20; // Example rate for WDV (adjust as needed)
        let bookValue = purchasePrice;
        let accumulatedDepreciation = 0;
        const depreciationSchedule = [];

        console.log('Starting WDV calculation...');
        console.log(`Initial Book Value: ${bookValue}`);

        for (let year = startYear; year < parseInt(startYear) + parseInt(usefulLife); year++) {
            const annualDepreciation = Math.min((bookValue * rate) / 100, bookValue - residualValue);
            accumulatedDepreciation += annualDepreciation;
            bookValue -= annualDepreciation;

            depreciationSchedule.push({
                year: `${year} - ${year + 1}`,
                annualDepreciation: annualDepreciation.toFixed(2),
                accumulatedDepreciation: accumulatedDepreciation.toFixed(2),
                GrossValue: purchasePrice,
                bookValue: bookValue.toFixed(2)
            });

            console.log(`Year: ${year}, Annual Depreciation: ${annualDepreciation.toFixed(2)}, Book Value: ${bookValue.toFixed(2)}`);
        }

        return {
            method: 'Written Down Value (WDV)',
            rate: rate.toFixed(2),
            accumulatedDepreciation: accumulatedDepreciation.toFixed(2),
            bookValue: bookValue.toFixed(2),
            GrossValue: purchasePrice,
            depreciationSchedule: depreciationSchedule
        };

    } catch (error) {
        console.error('Error in WDV calculation:', error);
        return null;
    }
}



function calculateStraightLineDepreciation(purchasePrice, residualValue, usefulLife, startYear) {
    const annualDepreciation = (purchasePrice - residualValue) / usefulLife;
    let accumulatedDepreciation = 0;
    let bookValue = purchasePrice;
    const depreciationSchedule = [];
    for (let year = startYear; year < parseInt(startYear) + parseInt(usefulLife); year++) {
        accumulatedDepreciation += annualDepreciation;
        bookValue -= annualDepreciation;
        depreciationSchedule.push({
            year: `${year} - ${year + 1}`,
            annualDepreciation: annualDepreciation?.toFixed(2),
            accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
            GrossValue: purchasePrice,
            bookValue: bookValue?.toFixed(2)
        });
    }

    return {
        method: 'Straight Line',
        annualDepreciation: annualDepreciation?.toFixed(2),
        accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
        bookValue: bookValue,
        GrossValue: purchasePrice,
        depreciationSchedule: depreciationSchedule
    };
}
function calculateDoubleDecliningBalance(purchasePrice, residualValue, usefulLife, startYear) {
    const rate = (2 / usefulLife) * 100;
    let bookValue = purchasePrice;
    let accumulatedDepreciation = 0;
    const depreciationSchedule = [];

    for (let year = startYear; year < parseInt(startYear) + parseInt(usefulLife); year++) {
        const annualDepreciation = Math.min((bookValue * rate) / 100, bookValue - residualValue);
        accumulatedDepreciation += annualDepreciation;
        bookValue -= annualDepreciation;
        depreciationSchedule.push({
            year: `${year} - ${year + 1}`,
            annualDepreciation: annualDepreciation?.toFixed(2),
            accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
            GrossValue: purchasePrice,
            bookValue: bookValue?.toFixed(2)
        });
    }

    return {
        method: 'Double Declining Balance',
        rate: rate?.toFixed(2),
        annualDepreciation: accumulatedDepreciation?.toFixed(2),
        accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
        bookValue: bookValue?.toFixed(2),
        depreciationSchedule: depreciationSchedule
    };
}
function calculateUnitsOfProductionDepreciation(purchasePrice, residualValue, unitsProduced, totalUnits, startYear) {
    const depreciationPerUnit = (purchasePrice - residualValue) / totalUnits;
    const annualDepreciation = unitsProduced?.map((units, index) => ({
        year: startYear + index,
        annualDepreciation: (units * depreciationPerUnit)?.toFixed(2)
    }));

    let accumulatedDepreciation = 0;
    let bookValue = purchasePrice;

    const depreciationSchedule = annualDepreciation.map(({ year, annualDepreciation }) => {
        accumulatedDepreciation += parseFloat(annualDepreciation);
        bookValue -= parseFloat(annualDepreciation);
        return {
            year: `${year} - ${year + 1}`,
            annualDepreciation: annualDepreciation,
            accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
            GrossValue: purchasePrice,
            bookValue: bookValue?.toFixed(2)
        };
    });

    return {
        method: 'Units of Production',
        depreciationPerUnit: depreciationPerUnit?.toFixed(2),
        accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
        bookValue: bookValue?.toFixed(2),
        GrossValue: purchasePrice,
        depreciationSchedule: depreciationSchedule
    };
}
function calculateSumOfYearsDigitsDepreciation(purchasePrice, residualValue, usefulLife, startYear) {
    const sumOfYearsDigits = (usefulLife * (usefulLife + 1)) / 2;
    let accumulatedDepreciation = 0;
    let bookValue = purchasePrice;
    const depreciationSchedule = [];

    for (let year = startYear; year < parseInt(startYear) + parseInt(usefulLife); year++) {
        const annualDepreciation = ((usefulLife - (year - startYear) + 1) / sumOfYearsDigits) * (purchasePrice - residualValue);
        accumulatedDepreciation += annualDepreciation;
        bookValue -= annualDepreciation;
        depreciationSchedule.push({
            year: `${year} - ${year + 1}`,
            annualDepreciation: annualDepreciation?.toFixed(2),
            accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
            GrossValue: purchasePrice,
            bookValue: bookValue?.toFixed(2)
        });
    }

    return {
        method: 'Sum of the Years\' Digits',
        sumOfYearsDigits: sumOfYearsDigits,
        accumulatedDepreciation: accumulatedDepreciation?.toFixed(2),
        bookValue: bookValue?.toFixed(2),
        GrossValue: purchasePrice,
        depreciationSchedule: depreciationSchedule
    };
}
