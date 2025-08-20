import { formatDate } from './formatDate'

  test('ISO(UTCの正午)を日本語表記にフォーマットする', () => {
    const out = formatDate('2024-07-01T12:34:56.000Z')
    // 「YYYY年M月D日」っぽい形を許容的に確認
    expect(out).toMatch(/^\d{4}年\d{1,2}月\d{1,2}日$/)
    // さらに部分一致でも意図を補強
    expect(out).toContain('年')
    expect(out).toContain('月')
    expect(out).toContain('日')
  })

  test('日付だけのISO文字列でも期待どおりに表示される', () => {
    const out = formatDate('2024-07-01')
    // 文字列の細部差異に強いチェック
    expect(out).toMatch(/^2024.*7月.*1日$/)
  })

  test('無効な入力は例外を投げる', () => {
    expect(() => formatDate('not-a-date')).toThrow()
  })
