/**
 * KANT 체육센터 수강료 계산기
 */

// 기본 요금
const fares = [
    { category: '청소년', minAge: 0, maxAge: 19, fare: 40_000 },
    { category: '성인', minAge: 20, maxAge: 64, fare: 60_000 },
    { category: '경로', minAge: 65, maxAge: Infinity, fare: 30_000 },
];

// 회원 정보
const name = '이수영';
const ageText = '17';
const course = '수영기초';
const day = '토';
let weekend = false;
const isMember = true;
const hasCoupon = true;
const age = Number(ageText);

console.log(`회원: ${name} / 나이: ${ageText}세 / 강좌: ${course} (${day}요일)`);
console.log(typeof ageText, typeof age);

// 연령별 기본 요금
const basicFare = fares.find((item) => age >= item.minAge && age <= item.maxAge);
console.log(`구분: ${basicFare.category} / 기본 요금: ${basicFare.fare.toLocaleString('ko-KR')}원`);

// 실제 적용 요금
let totalFare = basicFare.fare;

// 주말반 추가 요금
switch (day) {
    case '토':
    case '일':
        weekend = true;
        totalFare += 5_000;
        break;
    default:
}

// 회원 할인
isMember ? (totalFare = Math.round(totalFare * 0.9)) : totalFare;

// 쿠폰 할인
hasCoupon ? (totalFare -= 5000) : totalFare;

console.log(`${course} ${weekend ? '주말반' : '평일반'} · ${isMember ? '회원' : '비회원'} → 월 수강료 ${totalFare.toLocaleString('ko-KR')}원`);

// 누적 수강료
let total = 0;
let months = 0;

// 1~6개월 누적 수강료
for (let m = 0; m < 6; m++) {
    total += totalFare;
    console.log(`${m + 1}개월: ${total.toLocaleString('ko-KR')}원`);
}

total = 0;

// 300,000원 이상이 되는 첫 달
while (total <= 300_000) {
    months++;
    total += totalFare;
}
console.log(`${months}개월째에 누적 ${total.toLocaleString('ko-KR')}원으로 30만원 이상이 됩니다.`);
