export function money(value) {
    if (!value) {
        return '0đ';
    }

    try {
        let money = Number(value);
        let moneyVND = money.toLocaleString('it-IT', {
            minimumFractionDigits: 0,
            maximumFractionDigits: 2 
        });
        return moneyVND.replace('VND', '') + ' đ';
    } catch (e) {
        return '0 đ';
    }
}