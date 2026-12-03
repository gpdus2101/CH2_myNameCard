// ==================================================
// [5번 문제]
// ==================================================

// 기본 요금
const baseFeeList = [
    { ageGroup: '청소년', minAge: 0, maxAge: 19, fee: 40_000 },
    { ageGroup: '성인', minAge: 20, maxAge: 64, fee: 60_000 },
    { ageGroup: '경로', minAge: 65, maxAge: Infinity, fee: 30_000 },
];

console.log(`호이스팅 확인: ${getBaseFee(17).toLocaleString('ko-KR')}원`);

// 연령별 기본 요금
function getBaseFee(age) {
    if (isNaN(age)) return null;
    const base = baseFeeList.find((item) => age >= item.minAge && age <= item.maxAge);
    return base.fee;
}

// 주말반 추가 요금
const getWeekendFee = function (day) {
    switch (day) {
        case '토':
        case '일':
            return 5_000;
        default:
            return 0;
    }
};

// 회원•비회원 할인
const applyDiscount = (fee, isMember, hasCoupon = false) => {
    isMember ? (fee = Math.round(fee * 0.9)) : fee;
    isMember && hasCoupon ? (fee -= 5_000) : fee;
    return fee;
};

// 월 수강료
function calcFee(ageText, day, isMember, hasCoupon) {
    if (getBaseFee(ageText) === null) {
        return null;
    }

    let fee = getBaseFee(ageText);
    fee += getWeekendFee(day);
    return applyDiscount(fee, isMember, hasCoupon);
}

console.log(`이수영: ${formatNum(calcFee('17', '토', true, true))}`);
console.log(`김칸트: ${formatNum(calcFee('30', '화', true))}`);
console.log(`정우주: ${calcFee('abc', '월', false) ?? '나이를 확인해 주세요.'}`);

// ==================================================
// [6번 문제]
// ==================================================

const members = [
    {
        name: '이수영',
        ageText: '17',
        day: '토',
        isMember: true,
        hasCoupon: true,
    },
    {
        name: '김칸트',
        ageText: '30',
        day: '화',
        isMember: true,
        hasCoupon: false,
    },
    {
        name: '박건강',
        ageText: '70',
        day: '일',
        isMember: false,
        hasCoupon: true,
    },
    {
        name: '최하늘',
        ageText: '45',
        day: '수',
        isMember: false,
        hasCoupon: false,
    },
];
const names = [];
const fees = [];

members.push({ name: '정우주', ageText: 'abc', day: '월', isMember: false, hasCoupon: false });
members.unshift({ name: '한바다', ageText: '8', day: '일', isMember: true, hasCoupon: false });

console.log('=== 수강생 명단 ===');
console.log(`수강생 ${members.length}명 / 첫 번째: ${members[0].name} / 마지막: ${members.at(-1).name}`);

function forEachMember(list, action) {
    for (const m of list) {
        action(m);
    }
}

forEachMember(members, (m) => {
    const fee = calcFee(m.ageText, m.day, m.isMember, m.hasCoupon);
    if (fee === null) {
        return '나이를 확인해 주세요.';
    }

    names.push(m.name);
    fees.push(fee);

    console.log(`${m.name}: ${formatNum(fee)}`);
});

const sum = fees.reduce((acc, cur) => acc + cur, 0);
const avg = sum / fees.length;
console.log(`계산 완료 ${fees.length}명 • 합계 ${formatNum(sum)} • 평균 ${formatNum(avg)}`);

function formatNum(num) {
    return `${num.toLocaleString('ko-KR')}원`;
}

console.log(`박건강 등록 여부: ${names.includes('박건강')} / 최하늘 위치: ${names.indexOf('최하늘')} / 강하늘 위치: ${names.indexOf('강하늘')}`);
console.log(`기존 수강생: ${names.slice(1, 5)}`);

// ==================================================
// [7번 문제]
// ==================================================

const center = {
    name: 'KANT 체육센터',
    phone: '02-123-4567',
    courses: ['수영 기초', '아쿠아로빅'],
    memo: '임시 메모',
};

center.phone = '02-765-4321';
delete center.memo;
center.openTime = '06:00';
center.courses.push('필라테스');
center.monthlyTotal = formatNum(sum);

const json = JSON.stringify(center);
const saved = JSON.parse(json);
console.log('=== 센터 정보 JSON ===');
console.log(json);
console.log(typeof json, typeof saved);
console.log(`${saved.name} • 강좌 ${saved.courses.length}개 (최근 추가: ${saved.courses.at(-1)}) • 이번 달 수강료 ${saved.monthlyTotal}`);
