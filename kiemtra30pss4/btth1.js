let n = 20;

if (n % 2 === 0) {
    console.log(`Số ${n} là số chẵn `);
} else {
    console.log(`Số ${n} là số lẻ`);
}
if (n<=0) {
    console.log(`Số ${n} là số âm `)
} else {
    console.log(`Số ${n} là số dương `)
}
for (let i = 0; i <= n; i++) {
    if (n > 0) {
        console.log(i);
    } else if (n <= 0) {
        console.log("Giá trị n không hợp lệ để tạo dãy số");
    }

}

