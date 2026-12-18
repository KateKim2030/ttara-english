"""Content added after the first release. Everything here is written for this app (no outside text).

NEW_SENTENCES and NEW_LISTENS go to the front of their lists so new material comes up first.
Bump CONTENT_VERSION whenever new material is put at the front: it sends everyone back to item 1 once.
"""

CONTENT_VERSION = 5

# Order = button order for the new categories (가족, 리액션), then additions to existing ones.
NEW_SENTENCES = [
    ("가족", "Good morning! Did you sleep well?", "좋은 아침! 잘 잤어?"),
    ("가족", "Breakfast is ready.", "아침 준비됐어."),
    ("가족", "Hurry up, or you'll be late.", "서둘러, 안 그러면 늦어."),
    ("가족", "Did you finish your homework?", "숙제 다 했어?"),
    ("가족", "How was school today?", "오늘 학교 어땠어?"),
    ("가족", "Can you help me with the dishes?", "설거지 좀 도와줄래?"),
    ("가족", "Dinner is ready!", "저녁 다 됐어!"),
    ("가족", "Let's watch a movie together.", "같이 영화 보자."),
    ("가족", "Don't forget to brush your teeth.", "양치하는 거 잊지 마."),
    ("가족", "I'm so proud of you.", "네가 정말 자랑스러워."),
    ("가족", "Thank you for helping me.", "도와줘서 고마워."),
    ("가족", "Good night. Sleep tight.", "잘 자. 푹 자."),
    ("리액션", "That's amazing!", "정말 멋지다!"),
    ("리액션", "No way!", "말도 안 돼!"),
    ("리액션", "Really? Tell me more.", "정말? 더 얘기해 줘."),
    ("리액션", "That makes sense.", "그거 말 되네."),
    ("리액션", "I know, right?", "그러니까 말이야!"),
    ("리액션", "Good for you!", "잘됐다!"),
    ("리액션", "Oh no, that's too bad.", "아이고, 안됐다."),
    ("리액션", "Me too.", "나도."),
    ("리액션", "What about you?", "너는 어때?"),
    ("리액션", "Sounds good to me.", "난 좋아."),
    ("여행", "A table for three, please.", "세 명 자리 부탁해요."),
    ("여행", "Can I see the menu, please?", "메뉴 좀 볼 수 있을까요?"),
    ("여행", "I'll have this one, please.", "이걸로 할게요."),
    ("여행", "I'm allergic to nuts.", "저는 견과류 알레르기가 있어요."),
    ("여행", "Can I try this on?", "이거 입어 봐도 돼요?"),
    ("여행", "Do you have this in a smaller size?", "이거 더 작은 사이즈 있나요?"),
    ("여행", "I don't feel well.", "몸이 안 좋아요."),
    ("여행", "Where is the nearest pharmacy?", "가장 가까운 약국이 어디예요?"),
    ("유튜브", "Hi everyone, welcome back to my channel.", "여러분 안녕하세요, 제 채널에 다시 오신 걸 환영해요."),
    ("유튜브", "Today I'm going to show you my favorite camping gear.", "오늘은 제가 제일 좋아하는 캠핑 장비를 보여 드릴게요."),
    ("유튜브", "Let me show you how it works.", "어떻게 작동하는지 보여 드릴게요."),
    ("유튜브", "This is my favorite part.", "이게 제가 제일 좋아하는 부분이에요."),
    ("유튜브", "It's really easy to set up.", "설치가 정말 쉬워요."),
    ("유튜브", "It's light and easy to carry.", "가볍고 들고 다니기 편해요."),
    ("유튜브", "I'll put the link in the description.", "링크는 설명란에 넣어 둘게요."),
    ("유튜브", "Let me know in the comments.", "댓글로 알려 주세요."),
    ("유튜브", "See you in the next video.", "다음 영상에서 만나요."),
    ("유튜브", "Have a great day!", "좋은 하루 보내세요!"),
]

# Extra lines appended to the four made-up news items in ttara_v2.html, so every news item is about ten lines.
NEWS_EXTRA = {
    "Rain Closes Campsites": [
        ("To get a refund, they can call or send an email.", "환불을 받으려면 전화나 이메일로 신청하면 됩니다."),
        ("Some campers spent Friday night in a school gym in town.", "일부 캠퍼는 금요일 밤을 마을 학교 체육관에서 보냈습니다."),
        ("Rangers helped families pack up and drive down safely.", "레인저들이 가족들의 짐 정리와 안전한 하산을 도왔습니다."),
        ("Workers are now clearing fallen trees from the roads.", "지금은 작업자들이 도로에 쓰러진 나무를 치우고 있습니다."),
        ("Officials ask campers to check the weather before every trip.", "관계자들은 캠핑 갈 때마다 날씨를 확인해 달라고 당부합니다."),
    ],
    "A Library That Lends Tents": [
        ("The idea came from a librarian who loves camping.", "이 아이디어는 캠핑을 좋아하는 한 사서에게서 나왔습니다."),
        ("Each kit comes with a short guide for beginners.", "장비마다 초보자를 위한 짧은 안내서가 함께 들어 있습니다."),
        ("So far, more than three hundred people have borrowed gear.", "지금까지 300명이 넘는 사람이 장비를 빌렸습니다."),
        ("Most items come back clean and in good shape.", "대부분의 물품은 깨끗하고 멀쩡한 상태로 돌아옵니다."),
        ("Other libraries nearby are asking how to start their own.", "근처 다른 도서관들도 어떻게 시작하는지 묻고 있습니다."),
    ],
    "Grandmother's Kitchen Goes Viral": [
        ("In the video, her grandmother makes dumplings and tells old stories.", "영상에서 할머니는 만두를 빚으며 옛날이야기를 들려줍니다."),
        ("Many viewers said it reminded them of their own families.", "많은 시청자가 자기 가족이 떠오른다고 말했습니다."),
        ("Some people started sending in their own family recipes.", "자기 집 요리법을 보내오는 사람들도 생겼습니다."),
        ("The grandmother says she is surprised but very happy.", "할머니는 놀랐지만 무척 기쁘다고 말합니다."),
        ("The cookbook will come out next spring.", "요리책은 내년 봄에 나올 예정입니다."),
    ],
    "Night Buses Are Coming": [
        ("There will be four new routes at first.", "처음에는 새 노선 네 개가 생깁니다."),
        ("A bus will come every thirty minutes.", "버스는 30분마다 옵니다."),
        ("Every bus will have cameras for safety.", "모든 버스에는 안전을 위해 카메라가 달립니다."),
        ("Some people worry about the cost to the city.", "일부는 시의 비용 부담을 걱정합니다."),
        ("But many say it will help people get home safely.", "하지만 많은 사람이 안전한 귀가에 도움이 될 거라고 말합니다."),
    ],
}

# Lines: (who, en, ko); who "" is a single narrator, "A"/"B" are two voices.
NEW_LISTENS = [
    # Speech, Dec 2026: ideas from Sam Altman's a16z podcast interview (released Dec 6), as reported by Al Jazeera (Dec 7).
    # Paraphrased in simple first-person English for practice; not his exact words.
    ("연설", "Sam Altman: On the Eve · Dec\u00a02026", "알트먼은 몇 년의 세상을 확신하지 못한다고 했나요?", "2029년", [
        ("", "I believe we are on the eve of something huge.", "저는 우리가 엄청난 일이 시작되기 바로 전에 와 있다고 믿습니다."),
        ("", "Some people call it the singularity.", "어떤 사람들은 그것을 특이점이라고 부릅니다."),
        ("", "The next AI models may help us invent things that once seemed impossible.", "다음 AI 모델은 한때 불가능해 보이던 것을 발명하도록 도울지도 모릅니다."),
        ("", "Think of tiny robots inside the body, or a cure for the common cold.", "몸속의 아주 작은 로봇이나 감기 치료제를 떠올려 보세요."),
        ("", "For a long time, I could make good guesses about the future.", "오랫동안 저는 미래를 꽤 잘 예측할 수 있었습니다."),
        ("", "But I am not sure what the world will look like in 2029.", "하지만 2029년의 세상이 어떤 모습일지는 확신하지 못합니다."),
        ("", "Twenty or thirty years from now, people will look back at us in surprise.", "20~30년 뒤 사람들은 놀라며 우리를 돌아볼 겁니다."),
        ("", "They won't believe we spent days in bed with the flu.", "우리가 독감으로 며칠씩 누워 지냈다는 걸 믿지 못할 거예요."),
        ("", "Or that some of us spent three hours a day getting to work.", "하루 세 시간씩 출퇴근했다는 것도요."),
        ("", "Some of these choices are not only for companies, so governments and AI labs must work closely together.", "이런 결정 중 일부는 기업만의 몫이 아니어서, 정부와 AI 연구소가 긴밀히 협력해야 합니다."),
    ]),
    # Real news, Dec 2026: facts checked against the sources noted, sentences written for this app.
    # blog.youtube 2026 year-end lists (Dec 1); "six years" and LouisAyy details from Earlygame / PPC.land.
    ("뉴스", "YouTube's Top Creators · Dec\u00a02026", "미국 순위에서 MrBeast는 몇 위였나요?", "3위", [
        ("", "YouTube released its list of top creators for 2026 on December first.", "유튜브가 12월 1일 2026년 인기 크리에이터 목록을 발표했습니다."),
        ("", "In the United States, MrBeast finished third.", "미국에서 MrBeast는 3위를 차지했습니다."),
        ("", "It's the first time in six years that he didn't take the top spot.", "6년 만에 처음으로 1위를 놓쳤습니다."),
        ("", "Number one was LouisAyy, a British comedian who makes Shorts.", "1위는 쇼츠를 만드는 영국 코미디언 LouisAyy였습니다."),
        ("", "The ranking counts subscribers gained this year, not total subscribers.", "순위는 총 구독자가 아니라 올해 늘어난 구독자 수로 정해집니다."),
        ("", "YouTube also shared lists of top songs, top podcasts, and trending topics.", "유튜브는 인기 노래, 인기 팟캐스트, 화제의 주제 목록도 함께 발표했습니다."),
        ("", "The number one song was Choosin' Texas by Ella Langley.", "1위 노래는 엘라 랭글리의 'Choosin' Texas'였습니다."),
        ("", "Grand Theft Auto VI was a top topic, even though it only came out on November nineteenth.", "GTA 6는 11월 19일에야 나왔는데도 최고 화제였습니다."),
        ("", "On release day, videos with the game's name in the title got over three and a half billion views worldwide.", "출시 당일 제목에 게임 이름이 들어간 영상은 전 세계 조회수 35억 회를 넘었습니다."),
        ("", "Videos about The Backrooms, which became a movie this year, have been viewed more than fifteen billion times.", "올해 영화로 나온 '백룸' 관련 영상은 150억 회 넘게 조회됐습니다."),
    ]),
    # blog.google "Google Flow agent preview" (Dec 15).
    ("뉴스", "Google's New Video Agent · Dec\u00a02026", "이 도구로 만들 수 있는 영상은 최대 몇 초인가요?", "60초", [
        ("", "On December fifteenth, Google showed a new AI agent in its video tool, Flow.", "12월 15일 구글이 영상 도구 Flow의 새 AI 에이전트를 공개했습니다."),
        ("", "It can plan, create, and edit videos up to sixty seconds long.", "최대 60초 길이의 영상을 기획하고 만들고 편집할 수 있습니다."),
        ("", "You simply describe what you want in plain language in one chat.", "한 채팅창에서 원하는 것을 쉬운 말로 설명하기만 하면 됩니다."),
        ("", "You can also upload reference pictures and your own logo.", "참고 사진과 내 로고도 올릴 수 있습니다."),
        ("", "The agent makes a full shot list and puts the clips together into a finished edit.", "에이전트가 전체 촬영 목록을 짜고 클립을 이어 완성된 편집본을 만듭니다."),
        ("", "It can add background music and turn the final cut into wide, vertical, or square videos.", "배경음악을 넣고, 완성본을 가로·세로·정사각형 영상으로 바꿀 수 있습니다."),
        ("", "You can change one shot or the voiceover timing without making the whole video again.", "영상 전체를 다시 만들지 않고 장면 하나나 내레이션 타이밍만 바꿀 수 있습니다."),
        ("", "For now, only AI Ultra subscribers can try it on a computer.", "지금은 AI Ultra 구독자만 컴퓨터에서 써 볼 수 있습니다."),
        ("", "If they don't like it, they can switch back to the classic Flow in Settings.", "마음에 들지 않으면 설정에서 예전 Flow로 돌아갈 수 있습니다."),
        ("", "Google plans to open it to more people in early 2027.", "구글은 2027년 초 더 많은 사람에게 열 계획입니다."),
    ]),
    # nps.gov/shen campground reservations + concessions prospectus; operator not named on NPS pages, so left out.
    ("뉴스", "Shenandoah Campgrounds Change Hands · Dec\u00a02026", "2027년 캠핑장 예약은 언제 열리나요?", "1월 2일", [
        ("", "Shenandoah National Park in Virginia is changing how its campgrounds are run.", "버지니아의 셰넌도어 국립공원이 캠핑장 운영 방식을 바꿉니다."),
        ("", "Until now, the park service ran them itself.", "지금까지는 국립공원관리청이 직접 운영해 왔습니다."),
        ("", "Starting in January, a private company will manage them under a fifteen-year contract.", "1월부터 민간 업체가 15년 계약으로 운영합니다."),
        ("", "The contract covers four campgrounds along Skyline Drive.", "계약에는 스카이라인 드라이브를 따라 있는 캠핑장 네 곳이 들어갑니다."),
        ("", "They are Mathews Arm, Big Meadows, Lewis Mountain, and Loft Mountain.", "매튜스 암, 빅 메도스, 루이스 마운틴, 로프트 마운틴입니다."),
        ("", "Twenty-four sites at Mathews Arm will get electricity, so RVs won't need noisy generators.", "매튜스 암의 24개 사이트에 전기가 들어와 RV가 시끄러운 발전기를 쓰지 않아도 됩니다."),
        ("", "The new company will set camping prices, and the park expects them to rise over time.", "캠핑 요금은 새 업체가 정하며, 공원은 시간이 지나면서 오를 것으로 봅니다."),
        ("", "The park says the deal will add two and a half million dollars a year to its budget.", "공원은 이번 계약으로 해마다 250만 달러가 예산에 더해진다고 밝혔습니다."),
        ("", "Reservations for the 2027 season will open on January second.", "2027년 시즌 예약은 1월 2일에 열립니다."),
        ("", "Campers can book up to six months ahead on Recreation.gov.", "캠퍼들은 Recreation.gov에서 최대 6개월 앞까지 예약할 수 있습니다."),
    ]),
    # KTLA / Fox LA opening coverage (Dec 2); cost from KTLA; P-22 and coyote sightings from KTLA and Wikipedia.
    ("뉴스", "A Bridge for Wildlife · Dec\u00a02026", "다리를 짓는 데 얼마가 들었나요?", "1억 1,400만 달러", [
        ("", "A huge bridge for animals opened over a freeway near Los Angeles on December second.", "12월 2일 LA 근처 고속도로 위에 동물을 위한 거대한 다리가 개통했습니다."),
        ("", "It is named after Wallis Annenberg, who gave twenty-five million dollars to start the project.", "다리 이름은 사업을 시작하도록 2,500만 달러를 기부한 월리스 애넌버그에서 따왔습니다."),
        ("", "It crosses ten lanes of traffic and is believed to be the largest wildlife crossing in the world.", "10차선 도로를 가로지르며, 세계에서 가장 큰 야생동물 통로로 여겨집니다."),
        ("", "About three hundred thousand cars drive under it every day.", "매일 약 30만 대의 차가 그 아래를 지납니다."),
        ("", "Building started in 2022 and took about four years.", "공사는 2022년에 시작해 약 4년이 걸렸습니다."),
        ("", "The project cost one hundred and fourteen million dollars.", "공사비는 1억 1,400만 달러가 들었습니다."),
        ("", "About six thousand people also gave money to help.", "시민 약 6천 명도 돈을 보태 도왔습니다."),
        ("", "P-22, a famous mountain lion, became the symbol of the campaign to build it.", "유명한 퓨마 P-22가 다리 건설 운동의 상징이 되었습니다."),
        ("", "Cameras have already spotted coyotes walking across it.", "카메라에는 벌써 다리를 건너는 코요테가 찍혔습니다."),
        ("", "Scientists have also seen bobcats, deer, and a mountain lion with two kittens in the hills nearby.", "과학자들은 근처 언덕에서 스라소니, 사슴, 새끼 두 마리를 데린 퓨마도 봤습니다."),
    ]),
    ("여행", "Boarding Announcement", "탑승은 몇 번 게이트에서 하나요?", "23번 게이트", [
        ("", "Good afternoon, passengers.", "승객 여러분, 안녕하세요."),
        ("", "Flight 702 to Vancouver is now boarding.", "밴쿠버행 702편이 지금 탑승을 시작합니다."),
        ("", "Please go to gate twenty-three.", "23번 게이트로 가 주십시오."),
        ("", "Families with small children may board first.", "어린 자녀를 동반한 가족은 먼저 탑승하실 수 있습니다."),
        ("", "Please have your passport and boarding pass ready.", "여권과 탑승권을 준비해 주십시오."),
    ]),
    ("여행", "Checking In at a Hotel", "아침 식사는 어디에서 하나요?", "2층", [
        ("A", "Hi, I'd like to check in. The name is Kim.", "안녕하세요, 체크인하려고요. 김이에요."),
        ("B", "Welcome. You're staying for two nights, right?", "어서 오세요. 2박 하시는 거죠?"),
        ("A", "Yes. Is breakfast included?", "네. 아침 식사 포함인가요?"),
        ("B", "It is. It's served on the second floor from seven.", "네. 7시부터 2층에서 드립니다."),
        ("A", "Great. And what's the Wi-Fi password?", "좋네요. 와이파이 비밀번호는요?"),
        ("B", "It's on the back of your room key.", "방 열쇠 뒷면에 있어요."),
    ]),
    ("여행", "Ordering at a Restaurant", "손님은 샐러드에서 무엇을 빼 달라고 했나요?", "견과류", [
        ("B", "Are you ready to order?", "주문하시겠어요?"),
        ("A", "Yes. I'll have the chicken salad.", "네. 치킨 샐러드 주세요."),
        ("B", "Would you like anything to drink?", "마실 건 필요하세요?"),
        ("A", "Just water, please. Does the salad have nuts?", "물만 주세요. 샐러드에 견과류 들어가요?"),
        ("B", "It does, but we can leave them out.", "들어가는데 빼 드릴 수 있어요."),
        ("A", "Please do. I'm allergic to nuts.", "그렇게 해 주세요. 견과류 알레르기가 있어요."),
    ]),
    ("여행", "Asking for Directions", "박물관까지 걸어서 얼마나 걸리나요?", "10분쯤", [
        ("A", "Excuse me. How do I get to the museum?", "실례합니다. 박물관에 어떻게 가요?"),
        ("B", "Go straight for two blocks and turn left.", "두 블록 직진한 다음 왼쪽으로 도세요."),
        ("A", "Is it far from here?", "여기서 멀어요?"),
        ("B", "Not really. It's about ten minutes on foot.", "별로요. 걸어서 10분쯤이에요."),
        ("A", "Thank you so much.", "정말 감사합니다."),
        ("B", "No problem. Enjoy your visit!", "천만에요. 즐거운 관람 되세요!"),
    ]),
    # Story: Netflix drama 천천히 강렬하게 (Tantara, Dec 2026), Part 1 and the start of Part 2.
    # Plot points from Korean press summaries (topstarnews Dec 18, dailian); retold in my own simple English. No quiz.
    ("이야기", "Tantara 1: A Girl's Dream", "", "", [
        ("", "In the 1960s, a girl named Minja grew up in a poor town near an American army camp.", "1960년대, 민자라는 소녀는 미군 부대 근처의 가난한 마을에서 자랐어요."),
        ("", "To help her family, she sold things to the American soldiers.", "가족을 돕기 위해 민자는 미군들에게 물건을 팔았어요."),
        ("", "Her two best friends were Dong-gu and Jae-gwan.", "가장 친한 친구는 동구와 재관이었어요."),
        ("", "One day, her older sister Yang-ja took her to a show for the soldiers.", "어느 날 언니 양자가 민자를 미군 공연장에 데려갔어요."),
        ("", "The music was loud, and the stage lights were bright.", "음악은 크게 울렸고 무대 조명은 눈부셨어요."),
        ("", "Minja watched the singers, and she found her dream.", "민자는 가수들을 보며 꿈을 찾았어요."),
        ("", "She didn't want to sing herself.", "직접 노래하고 싶은 건 아니었어요."),
        ("", "She wanted to find great singers and put them on the stage.", "멋진 가수를 찾아내 무대에 세우고 싶었어요."),
        ("", "In other words, she wanted to be a manager.", "그러니까 매니저가 되고 싶었던 거예요."),
    ]),
    ("이야기", "Tantara 2: The Fire", "", "", [
        ("", "Life at home was never easy for Minja.", "민자에게 집안 사정은 늘 쉽지 않았어요."),
        ("", "There was a family secret about how she was born.", "민자의 출생에는 가족의 비밀이 있었어요."),
        ("", "Then one night, a fire broke out at Dong-gu's house.", "그러던 어느 날 밤, 동구네 집에 불이 났어요."),
        ("", "People blamed Minja, but it wasn't her fault.", "사람들은 민자를 탓했지만, 민자의 잘못이 아니었어요."),
        ("", "Because of the fire, she was kicked out of school.", "그 화재 때문에 민자는 학교에서 쫓겨났어요."),
        ("", "The three friends went their separate ways.", "세 친구는 각자의 길로 흩어졌어요."),
        ("", "Years later, Minja was working long hours at a sewing factory in Seoul.", "몇 년 뒤, 민자는 서울의 봉제 공장에서 긴 시간 일하고 있었어요."),
        ("", "But deep inside, the dream was still there.", "하지만 마음 깊은 곳에는 그 꿈이 그대로 있었어요."),
    ]),
    ("이야기", "Tantara 3: Let's Work Together", "", "", [
        ("", "One day, Minja ran into Dong-gu again.", "어느 날 민자는 동구와 다시 마주쳤어요."),
        ("", "They went to a nightclub to see a famous singer, Jane Kim.", "두 사람은 유명 가수 제인 킴을 보러 나이트클럽에 갔어요."),
        ("", "The crowd went wild when she sang.", "그녀가 노래하자 관객들이 열광했어요."),
        ("", "Minja looked around the room and saw a business chance.", "민자는 그곳을 둘러보며 사업 기회를 봤어요."),
        ("", "She turned to Dong-gu and said, \"Let's work together.\"", "민자는 동구를 보며 말했어요. \"우리 같이 일하자.\""),
        ("", "Soon, the two of them started working as managers.", "곧 두 사람은 매니저 일을 시작했어요."),
        ("", "For their first new singer, Minja chose her half-sister, Minhee.", "첫 신인 가수로 민자는 배다른 동생 민희를 골랐어요."),
        ("", "To get a hit song, they went to Seok Gil-yeo, the best composer of the time.", "히트곡을 얻으려고 두 사람은 당대 최고의 작곡가 석길여를 찾아갔어요."),
        ("", "But working with him was not going to be easy.", "하지만 그와 일하는 건 쉽지 않을 터였어요."),
        ("", "And their old friend Jae-gwan, now a radio producer, came back into their lives.", "그리고 이제 라디오 PD가 된 옛 친구 재관이 다시 두 사람 앞에 나타났어요."),
    ]),
    ("장비", "A Lantern for Every Trip", "한 번 충전하면 몇 시간 쓸 수 있나요?", "20시간쯤", [
        ("", "This is the lantern I take on every camping trip.", "이건 제가 캠핑 갈 때마다 챙기는 랜턴이에요."),
        ("", "It's small, but it's really bright.", "작지만 정말 밝아요."),
        ("", "On one charge, it lasts about twenty hours.", "한 번 충전하면 20시간쯤 가요."),
        ("", "You can also hang it from the top of your tent.", "텐트 천장에 걸 수도 있어요."),
        ("", "The only downside is that it gets a little warm.", "유일한 단점은 조금 따뜻해진다는 거예요."),
    ]),
    ("장비", "My Folding Chair", "의자 무게는 얼마인가요?", "1kg쯤", [
        ("", "Let me show you my favorite folding chair.", "제가 제일 좋아하는 접이식 의자를 보여 드릴게요."),
        ("", "It weighs about one kilogram.", "무게는 1kg쯤이에요."),
        ("", "It folds down to the size of a water bottle.", "접으면 물병만 한 크기가 돼요."),
        ("", "It takes less than a minute to set up.", "펴는 데 1분도 안 걸려요."),
        ("", "It's not cheap, but I use it every weekend.", "싸지는 않지만 주말마다 써요."),
    ]),
    ("장비", "Camp Stove Tips", "바람 부는 날에는 무엇을 쓰라고 했나요?", "바람막이", [
        ("", "Today I'll share three tips for using a camp stove.", "오늘은 캠핑 버너 쓰는 팁 세 가지를 알려 드릴게요."),
        ("", "First, always cook on a flat surface.", "첫째, 항상 평평한 곳에서 요리하세요."),
        ("", "Second, use a windscreen on windy days.", "둘째, 바람 부는 날에는 바람막이를 쓰세요."),
        ("", "Third, never use a stove inside your tent.", "셋째, 텐트 안에서는 절대 버너를 쓰지 마세요."),
        ("", "Stay safe and enjoy your meal.", "안전하게, 맛있게 드세요."),
    ]),
    ("장비", "Packing Light", "배낭 전체 무게는 몇 kg인가요?", "8kg", [
        ("", "People often ask me what's in my backpack.", "제 배낭에 뭐가 들었는지 자주 물어보세요."),
        ("", "The whole bag weighs only eight kilograms.", "가방 전체가 8kg밖에 안 돼요."),
        ("", "I bring one pot, one cup, and one spoon.", "냄비 하나, 컵 하나, 숟가락 하나만 가져가요."),
        ("", "My sleeping bag is the heaviest thing.", "침낭이 제일 무거워요."),
        ("", "Packing light makes the walk much more fun.", "짐을 가볍게 싸면 걷는 게 훨씬 즐거워요."),
    ]),
]

CATS = ["전체", "가족", "리액션", "일상", "여행", "캠핑", "편집", "유튜브"]
LCATS = ["전체", "뉴스", "연설", "이야기", "여행", "대화", "장비"]
