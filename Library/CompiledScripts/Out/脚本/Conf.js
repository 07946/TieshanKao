"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.wallLimit = exports.POINTS_ARRAY = void 0;
// body: 0: 左肩， 1右肩， 2: 左手, 3:右手
exports.POINTS_ARRAY = [
    // // 右
    {
        point: [
            { x: 280, y: -98.08, type: 1 }
        ],
        body: 1
    },
    {
        point: [
            { x: 240, y: 0, type: 0 }, { x: 50, y: 0, type: 0 },
            { x: 240, y: -200, type: 0 }, { x: 50, y: -200, type: 0 },
            { x: 240, y: -400, type: 0 }, { x: 50, y: -400, type: 0 },
        ],
        body: 1
    },
    {
        point: [
            { x: 240, y: 0, type: 0 }, { x: 140, y: 0, type: 0 }, { x: 50, y: 0, type: 0 },
            { x: 240, y: -400, type: 0 }, { x: 140, y: -400, type: 0 }, { x: 50, y: -400, type: 0 },
        ],
        body: 1
    },
    // 左
    {
        point: [
            { x: -280, y: -98.08, type: 1 }
        ],
        body: 0
    },
    {
        point: [
            { x: -240, y: 0, type: 0 }, { x: -50, y: 0, type: 0 },
            { x: -240, y: -200, type: 0 }, { x: -50, y: -200, type: 0 },
            { x: -240, y: -400, type: 0 }, { x: -50, y: -400, type: 0 },
        ],
        body: 0
    },
    {
        point: [
            { x: -240, y: 0, type: 0 }, { x: -140, y: 0, type: 0 }, { x: -50, y: 0, type: 0 },
            { x: -240, y: -400, type: 0 }, { x: -140, y: -400, type: 0 }, { x: -50, y: -400, type: 0 },
        ],
        body: 0
    },
    // 右
    {
        point: [
            { x: 280, y: -98.08, type: 1 }
        ],
        body: 1
    },
    {
        point: [
            { x: 240, y: 0, type: 0 }, { x: 140, y: 0, type: 0 },
            { x: 150, y: -200, type: 0 }, { x: 50, y: -200, type: 0 },
            { x: 50, y: -400, type: 0 }, { x: -50, y: -400, type: 0 },
        ],
        body: 1
    },
    {
        point: [
            { x: 240, y: 0, type: 0 }, { x: 192, y: 0, type: 0 }, { x: 144, y: 0, type: 0 }, { x: 96, y: 0, type: 0 },
            { x: 150, y: -200, type: 0 }, { x: 50, y: -200, type: 0 }, { x: -50, y: -200, type: 0 },
            { x: 240, y: -400, type: 0 }, { x: 192, y: -400, type: 0 }, { x: 144, y: -400, type: 0 }, { x: 96, y: -400, type: 0 },
        ],
        body: 1
    },
    // 左
    {
        point: [
            { x: -280, y: -98.08, type: 1 }
        ],
        body: 0
    },
    {
        point: [
            { x: -240, y: 0, type: 0 }, { x: -140, y: 0, type: 0 },
            { x: -150, y: -200, type: 0 }, { x: -50, y: -200, type: 0 },
            { x: -50, y: -400, type: 0 }, { x: 50, y: -400, type: 0 },
        ],
        body: 0
    },
    {
        point: [
            { x: -240, y: 0, type: 0 }, { x: -192, y: 0, type: 0 }, { x: -144, y: 0, type: 0 }, { x: -96, y: 0, type: 0 },
            { x: -150, y: -200, type: 0 }, { x: -50, y: -200, type: 0 }, { x: 50, y: -200, type: 0 },
            { x: -240, y: -400, type: 0 }, { x: -192, y: -400, type: 0 }, { x: -144, y: -400, type: 0 }, { x: -96, y: -400, type: 0 },
        ],
        body: 0
    },
];
exports.wallLimit = 9;
