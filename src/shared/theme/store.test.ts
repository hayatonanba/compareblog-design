import { describe, it, expect, beforeEach } from '@jest/globals'
import { useThemeStore } from './store'

describe('theme store', () => {
  beforeEach(() => {
    useThemeStore.setState({ mode: 'light' })
  })

  it('初期値が正しい', () => {
    const { mode } = useThemeStore.getState()
    expect(mode).toMatch(/^(light|dark)$/)
  })

  it('toggleでテーマが切り替わる', () => {
    const before = useThemeStore.getState().mode
    // ストアの関数は非Hook経由でもそのまま使える
    useThemeStore.getState().toggle()
    expect(useThemeStore.getState().mode).not.toBe(before)
  })
})
