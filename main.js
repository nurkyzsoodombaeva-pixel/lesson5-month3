const treasure = {
  key1: "value",
  key2: {
    value: [
      {
        first: [
          {
            second: [
              ,
              ,
              {
                third: {
                  newOne: [
                    { valueFirst: "error", valueSecond: "treasure is found!" },
                  ],
                },
              },
            ],
          },
        ],
      },
    ],
  },
};


const { 
  key2: {
    value: [
      {
        first: [
          {
            second: [,, { third: { newOne: [{ valueFirst, valueSecond }] }}]},
        ]
      }
    ]
  }
} = treasure

console.log(valueSecond);