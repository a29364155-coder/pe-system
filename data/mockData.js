const mockData = {
    "Mon": {
        1: [{ name: "鄭泉豪", venue: "操場", class: "三7" }, { name: "張雅筑", venue: "操場", class: "一11" }, { name: "胡傳華", venue: "草皮區", class: "六4" }, { name: "曾苡瑄", venue: "南穿堂", class: "一3" }],
        2: [{ name: "柯重宇", venue: "籃球場(北)", class: "四3" }, { name: "張雅筑", venue: "操場", class: "一10" }, { name: "胡傳華", venue: "籃球場(南)", class: "六5" }, { name: "高家華", venue: "羽球場(北)", class: "五7" }, { name: "許修誠", venue: "南穿堂", class: "二8" }, { name: "曾苡瑄", venue: "北穿堂", class: "一8" }],
        3: [{ name: "鄭泉豪", venue: "操場", class: "四10" }, { name: "柯重宇", venue: "籃球場(北)", class: "四1" }, { name: "張雅筑", venue: "操場", class: "一7" }, { name: "胡傳華", venue: "籃球場(南)", class: "六7" }, { name: "高家華", venue: "羽球場(南)", class: "五8" }, { name: "許修誠", venue: "南穿堂", class: "二2" }, { name: "曾苡瑄", venue: "D棟通廊(東)", class: "一12" }],
        6: [{ name: "柯重宇", venue: "籃球場(北)", class: "三8" }, { name: "張雅筑", venue: "操場", class: "三6" }, { name: "胡傳華", venue: "操場", class: "三2" }, { name: "高家華", venue: "草皮區", class: "五6" }, { name: "許修誠", venue: "車道前廊", class: "四4" }, { name: "曾苡瑄", venue: "橘色廣場", class: "四6" }],
        7: [{ name: "柯重宇", venue: "籃球場(南)", class: "三13" }, { name: "張雅筑", venue: "北穿堂", class: "三5" }, { name: "胡傳華", venue: "操場", class: "三4" }, { name: "高家華", venue: "草皮區", class: "五5" }, { name: "許修誠", venue: "車道前廊", class: "四5" }, { name: "曾苡瑄", venue: "橘色廣場", class: "四7" }]
    },
    "Tue": {
        2: [{ name: "柯重宇", venue: "籃球場(北)", class: "三12" }, { name: "張雅筑", venue: "操場", class: "四8" }, { name: "蔡雅竹", venue: "南穿堂", class: "一4" }, { name: "蔡怡萱", venue: "羽球場(北)", class: "二6" }, { name: "胡傳華", venue: "操場", class: "六6" }, { name: "高家華", venue: "籃球場(南)", class: "五2" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二1" }, { name: "曾苡瑄", venue: "北穿堂", class: "一5" }],
        3: [{ name: "柯重宇", venue: "籃球場(北)", class: "三9" }, { name: "張雅筑", venue: "操場", class: "四9" }, { name: "胡傳華", venue: "操場", class: "六8" }, { name: "高家華", venue: "草皮區", class: "五9" }, { name: "許修誠", venue: "D棟通廊(東)", class: "二4" }],
        6: [{ name: "鄭泉豪", venue: "操場", class: "四11" }, { name: "鄭智聰", venue: "籃球場(北)", class: "六2" }, { name: "柯重宇", venue: "羽球場(南)", class: "四2" }, { name: "張雅筑", venue: "南穿堂", class: "二12" }, { name: "蔡怡萱", venue: "羽球場(北)", class: "二3" }, { name: "胡傳華", venue: "草皮區", class: "三1" }, { name: "高家華", venue: "籃球場(南)", class: "五3" }, { name: "許修誠", venue: "車道前廊", class: "二11" }, { name: "曾苡瑄", venue: "北穿堂", class: "一1" }],
        7: [{ name: "鄭智聰", venue: "籃球場(北)", class: "六1" }, { name: "張雅筑", venue: "南穿堂", class: "一9" }, { name: "胡傳華", venue: "操場", class: "三3" }, { name: "高家華", venue: "草皮區", class: "五1" }, { name: "許修誠", venue: "車道前廊", class: "二5" }, { name: "曾苡瑄", venue: "北穿堂", class: "一2" }]
    },
    "Wed": {
        1: [{ name: "柯重宇", venue: "籃球場(北)", class: "三13" }, { name: "張雅筑", venue: "操場", class: "一10" }, { name: "蔡雅竹", venue: "南穿堂", class: "一4" }, { name: "高家華", venue: "草皮區", class: "五6" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二7" }, { name: "曾苡瑄", venue: "北穿堂", class: "一6" }],
        2: [{ name: "柯重宇", venue: "羽球場(北)", class: "三10" }, { name: "張雅筑", venue: "操場", class: "三5" }, { name: "蔡雅竹", venue: "南穿堂", class: "二10" }, { name: "胡傳華", venue: "操場", class: "三4" }, { name: "高家華", venue: "草皮區", class: "五8" }, { name: "許修誠", venue: "D棟通廊(東)", class: "二2" }, { name: "曾苡瑄", venue: "北穿堂", class: "一12" }],
        3: [{ name: "鄭智聰", venue: "籃球場(北)", class: "六3" }, { name: "柯重宇", venue: "羽球場(南)", class: "三11" }, { name: "張雅筑", venue: "操場", class: "三6" }, { name: "蔡雅竹", venue: "南穿堂", class: "二9" }, { name: "胡傳華", venue: "操場", class: "三2" }, { name: "高家華", venue: "草皮區", class: "五4" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二8" }, { name: "曾苡瑄", venue: "北穿堂", class: "一3" }]
    },
    "Thu": {
        1: [{ name: "柯重宇", venue: "籃球場(南)", class: "四2" }, { name: "張雅筑", venue: "操場", class: "二12" }, { name: "蔡怡萱", venue: "羽球場(北)", class: "二6" }, { name: "胡傳華", venue: "草皮區", class: "三3" }],
        2: [{ name: "鄭泉豪", venue: "操場", class: "三7" }, { name: "柯重宇", venue: "籃球場(北)", class: "四1" }, { name: "張雅筑", venue: "操場", class: "四9" }, { name: "蔡怡萱", venue: "羽球場(南)", class: "二3" }, { name: "胡傳華", venue: "操場", class: "三1" }, { name: "高家華", venue: "草皮區", class: "五1" }, { name: "許修誠", venue: "D棟通廊(東)", class: "二11" }, { name: "曾苡瑄", venue: "北穿堂", class: "一2" }],
        3: [{ name: "柯重宇", venue: "籃球場(北)", class: "四3" }, { name: "張雅筑", venue: "操場", class: "四8" }, { name: "高家華", venue: "草皮區", class: "五9" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二1" }, { name: "曾苡瑄", venue: "北穿堂", class: "一8" }],
        6: [{ name: "鄭泉豪", venue: "操場", class: "四10" }, { name: "胡傳華", venue: "草皮區", class: "六4" }, { name: "高家華", venue: "籃球場(南)", class: "五5" }, { name: "許修誠", venue: "車道前廊", class: "四5" }, { name: "曾苡瑄", venue: "橘色廣場", class: "四7" }],
        7: [{ name: "鄭泉豪", venue: "操場", class: "四11" }, { name: "胡傳華", venue: "草皮區", class: "六7" }, { name: "高家華", venue: "籃球場(南)", class: "五7" }, { name: "許修誠", venue: "車道前廊", class: "四4" }, { name: "曾苡瑄", venue: "橘色廣場", class: "四6" }]
    },
    "Fri": {
        1: [{ name: "鄭智聰", venue: "籃球場(北)", class: "六2" }, { name: "柯重宇", venue: "羽球場(北)", class: "三11" }, { name: "張雅筑", venue: "操場", class: "一7" }, { name: "蔡雅竹", venue: "南穿堂", class: "二10" }, { name: "高家華", venue: "草皮區", class: "五2" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二5" }, { name: "曾苡瑄", venue: "北穿堂", class: "一6" }],
        2: [{ name: "鄭智聰", venue: "籃球場(北)", class: "六3" }, { name: "柯重宇", venue: "羽球場(南)", class: "三10" }, { name: "張雅筑", venue: "操場", class: "一9" }, { name: "蔡雅竹", venue: "南穿堂", class: "二9" }, { name: "胡傳華", venue: "操場", class: "六8" }, { name: "高家華", venue: "草皮區", class: "五4" }, { name: "許修誠", venue: "D棟通廊(東)", class: "二7" }, { name: "曾苡瑄", venue: "北穿堂", class: "一1" }],
        3: [{ name: "鄭智聰", venue: "籃球場(北)", class: "六1" }, { name: "柯重宇", venue: "羽球場(北)", class: "三8" }, { name: "張雅筑", venue: "操場", class: "一11" }, { name: "胡傳華", venue: "操場", class: "六5" }, { name: "高家華", venue: "草皮區", class: "五3" }, { name: "許修誠", venue: "D棟通廊(西)", class: "二4" }, { name: "曾苡瑄", venue: "北穿堂", class: "一5" }],
        6: [{ name: "胡傳華", venue: "操場", class: "六6" }]
    }
};
