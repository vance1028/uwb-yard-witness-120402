import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const fixture = new URL('../data/yard-map.json', import.meta.url)

test('合成记录保留工位所需的设备与关联事实', async () => {
    const d = JSON.parse(await readFile(fixture, 'utf8'))
    assert(d.health[0].timeSlot < d.maps[1].since)
    assert(d.maps[1].since < d.requests[0].expiry)
    assert(d.requests[0].expiry > d.requests[1].opening)
    assert.equal(d.measurements[0].round, d.measurements[2].round)
    assert.notEqual(d.measurements[0].via,d.measurements[2].via)
    assert(d.maps[1].anchors.A4[1] !== d.maps[0].anchors.A4[1])
    const oldClock = d.stationClock.find(c => c.map === d.maps[0].id && c.anchor === 'A2')
    const newClock = d.stationClock.find(c => c.map === d.maps[1].id && c.anchor === 'A2')
    assert.notEqual(oldClock.offsetNs,newClock.offsetNs)
    const oldFrame = d.arrivalMeasurements.filter(m => m.timeSlot === 7)
    const newFrame = d.arrivalMeasurements.filter(m => m.timeSlot === 8)
    assert(oldFrame.length >= 3 && newFrame.length >= 3)
    assert(!newFrame.some(m => m.anchor === 'A3'))
    assert.equal(d.tags.find(t => t.tag === newFrame[0].tag).radioMode,'tdoa')
})
