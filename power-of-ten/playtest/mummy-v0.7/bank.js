const questionBank = [
  {skill:0, prompt:'What place is the 7 in 43.728?', answer:'Tenths', options:['Hundreds','Tenths','Hundredths','Thousandths'], why:'The 7 is immediately to the right of the decimal point.'},
  {skill:0, prompt:'What is the value of the 6 in 58,614?', answer:'600', why:'The 6 is in the hundreds place, so its value is 6 × 100.'},
  {skill:0, prompt:'What place is the 4 in 6.084?', answer:'Thousandths', options:['Ones','Tenths','Hundredths','Thousandths'], why:'The 4 is three places to the right of the decimal point.'},
  {skill:0, prompt:'What is the value of the 3 in 8.037?', answer:'0.03', why:'The 3 is in the hundredths place, so it represents three hundredths.'},
  {skill:1, prompt:'Write “six thousand forty-two” in standard form.', answer:'6,042', why:'There are six thousands, no hundreds, four tens, and two ones.'},
  {skill:1, prompt:'Write “twenty-four and seven hundredths” in standard form.', answer:'24.07', why:'Seven hundredths is 0.07. The zero holds the tenths place.'},
  {skill:1, prompt:'Write “two million fifty thousand six” in standard form.', answer:'2,050,006', why:'The millions, thousands, and ones groups are 2, 050, and 006.'},
  {skill:1, prompt:'Write “one billion nine and four thousandths” in standard form.', answer:'1,000,000,009.004', why:'One billion nine is 1,000,000,009. Four thousandths adds 0.004.'},
  {skill:2, prompt:'Which expression is 6,042 in expanded form?', answer:'6,000 + 40 + 2', options:['600 + 40 + 2','6,000 + 400 + 2','6,000 + 40 + 2','6,000 + 4 + 2'], why:'The 6 contributes 6,000, the 4 contributes 40, and the 2 contributes 2.'},
  {skill:2, prompt:'Write 300 + 20 + 4 + 0.05 in standard form.', answer:'324.05', why:'The whole-number terms make 324. Five hundredths is 0.05.'},
  {skill:2, prompt:'Which expression is 42.306 in expanded form?', answer:'40 + 2 + 0.3 + 0.006', options:['40 + 2 + 0.03 + 0.006','40 + 2 + 0.3 + 0.06','40 + 2 + 0.3 + 0.006','4 + 2 + 0.3 + 0.006'], why:'The 3 contributes three tenths and the 6 contributes six thousandths.'},
  {skill:2, prompt:'Write 5,000,000 + 90,000 + 200 + 0.008 in standard form.', answer:'5,090,200.008', why:'Combine the whole-number terms to get 5,090,200, then add eight thousandths.'},
  {skill:3, prompt:'How many times as much is the 5 in 50 as the 5 in 5?', answer:'10', why:'Moving one place left makes a digit’s value ten times as large.'},
  {skill:3, prompt:'What is one tenth of 0.7?', answer:'0.07', why:'One tenth of seven tenths is seven hundredths.'},
  {skill:3, prompt:'In 4,005.08, what place does the zero immediately after the decimal point hold?', answer:'Tenths', options:['Ones','Hundreds','Tenths','Hundredths'], why:'The first digit to the right of the decimal is in the tenths place.'},
  {skill:3, prompt:'Which number is ten times as large as 0.036?', answer:'0.36', options:['0.0036','0.036','0.36','3.6'], why:'Multiplying by ten moves each digit one place left relative to the decimal.'},
  {skill:4, prompt:'Round 18.49 to the nearest whole number.', answer:'18', why:'The tenths digit is 4, so keep the ones digit.'},
  {skill:4, prompt:'Round 4.382 to the nearest tenth.', answer:'4.4', why:'The hundredths digit is 8, so increase the tenths digit from 3 to 4.'},
  {skill:4, prompt:'Round 6.243 to the nearest hundredth.', answer:'6.24', why:'The thousandths digit is 3, so keep the hundredths digit.'},
  {skill:4, prompt:'Round 9.96 to the nearest tenth.', answer:'10.0', why:'The hundredths digit is 6. Increasing nine tenths by one tenth carries into the ones place.'},
];


