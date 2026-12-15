import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { planFullSite, planPaths } from './affectedPaths'

describe('planPaths products', () => {
  it('publishes the list but never a product detail page', () => {
    const plan = planPaths('products', 'pomohut', 'upsert', { featured: true })
    assert.ok(plan.render.includes('products/index.html'))
    assert.ok(plan.render.includes('index.html'))
    assert.ok(plan.render.includes('sitemap.xml'))
    assert.equal(
      plan.render.includes('products/pomohut/index.html'),
      false,
      'must not publish /products/pomohut/'
    )
    assert.ok(plan.remove.includes('products/pomohut/index.html'))
  })

  it('removes a product detail page on delete', () => {
    const plan = planPaths('products', 'pomohut', 'delete')
    assert.ok(plan.remove.includes('products/pomohut/index.html'))
    assert.equal(plan.render.includes('products/pomohut/index.html'), false)
  })
})

describe('planFullSite products', () => {
  it('removes product detail pages instead of rendering them', () => {
    const plan = planFullSite({
      posts: [],
      products: ['pomohut'],
      podcasts: [],
      videos: [],
      pages: [],
    })
    assert.ok(plan.render.includes('products/index.html'))
    assert.equal(plan.render.includes('products/pomohut/index.html'), false)
    assert.ok(plan.remove.includes('products/pomohut/index.html'))
  })
})
