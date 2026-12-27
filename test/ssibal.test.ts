import { check, general } from '../src'

describe('씨발', () => {
    test.each(['씨발', '씨 발', '아 씨발', '씨발놈', '씨발놈아', '이런 씨발 진짜'])('catches %s', text => {
        expect(check(text)).toBe(true)
        expect(general(text)).toBe(true)
    })

    // ordinary words that end in 씨 and are followed by 발, and words that begin with 씨발
    test.each(['아저씨 발', '글씨 발견', '날씨 발표', '솜씨 발휘', '생선 가시를 씨발라 먹듯'])('lets %s pass', text => {
        expect(check(text)).toBe(false)
        expect(general(text)).toBe(false)
    })
})
