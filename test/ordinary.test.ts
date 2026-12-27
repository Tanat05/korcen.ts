import { check, general } from '../src'

describe('ordinary words', () => {
    test.each([
        '다시 발급받고 싶어요', '다시발급', '접수 시 발생', '즉시 발송', '회의 시 발언', '서울시 발전', '서비스 이용 시 발열 체크',
        '이용 시 불편해요', '응시 불가', '신청 시 바뀐 점', '제시 바람', '표시 방법', '글씨 파일', '병 신고', '질병 신청',
        '5시 10분에 갔어요', '10시 10분',
        // what is left when a harmless word is taken out does not grow together
        '개발로 시키는 일', '병방송신청',
    ])('lets %s pass', text => {
        expect(check(text)).toBe(false)
        expect(general(text)).toBe(false)
    })
})

describe('swearing beside them', () => {
    test.each([
        '시발', '시 발', '시ㅡ발', '시발 급하네', '시발 생각할수록', '시발 전부 다', '시발열받네', '시발 언제 와', '시발 편하네',
        '이런 병신', '병신 고생하네', '다시 발급해라 시발', '5시 10분 시발', '개시키',
    ])('still catches %s', text => {
        expect(check(text)).toBe(true)
        expect(general(text)).toBe(true)
    })

    // 엑 is taken out as well, but has to leave no gap
    test('still catches 쉐엑스', () => expect(check('쉐엑스')).toBe(true))
})
