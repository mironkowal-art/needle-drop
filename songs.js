// One song per line: year | artist | title, plus | pl for Polish songs.
// The year is the original release.
// Add lines freely, then everyone reloads the page before the next game.
const SONGS = `
1960|Chubby Checker|The Twist
1961|Ben E. King|Stand by Me
1961|Ray Charles|Hit the Road Jack
1963|The Ronettes|Be My Baby
1963|Johnny Cash|Ring of Fire
1964|The Kinks|You Really Got Me
1964|Roy Orbison|Oh, Pretty Woman
1964|The Animals|The House of the Rising Sun
1965|The Rolling Stones|(I Can't Get No) Satisfaction
1965|James Brown|I Got You (I Feel Good)
1966|Nancy Sinatra|These Boots Are Made for Walkin'
1966|The Beach Boys|Good Vibrations
1967|Aretha Franklin|Respect
1967|The Doors|Light My Fire
1967|Van Morrison|Brown Eyed Girl
1967|Procol Harum|A Whiter Shade of Pale
1968|Steppenwolf|Born to Be Wild
1969|Neil Diamond|Sweet Caroline
1969|Creedence Clearwater Revival|Bad Moon Rising
1969|The Jackson 5|I Want You Back
1970|Simon & Garfunkel|Bridge over Troubled Water
1970|Black Sabbath|Paranoid
1971|John Lennon|Imagine
1971|Bill Withers|Ain't No Sunshine
1971|Led Zeppelin|Stairway to Heaven
1972|Stevie Wonder|Superstition
1972|Deep Purple|Smoke on the Water
1973|Elton John|Goodbye Yellow Brick Road
1974|ABBA|Waterloo
1974|Lynyrd Skynyrd|Sweet Home Alabama
1974|Carl Douglas|Kung Fu Fighting
1975|Queen|Bohemian Rhapsody
1976|ABBA|Dancing Queen
1976|Boney M.|Daddy Cool
1976|Eagles|Hotel California
1977|Bee Gees|Stayin' Alive
1977|Fleetwood Mac|Dreams
1977|David Bowie|Heroes
1978|Gloria Gaynor|I Will Survive
1978|Village People|Y.M.C.A.
1978|Dire Straits|Sultans of Swing
1978|Boney M.|Rasputin
1979|Michael Jackson|Don't Stop 'Til You Get Enough
1979|The Buggles|Video Killed the Radio Star
1979|AC/DC|Highway to Hell
1979|Pink Floyd|Another Brick in the Wall, Pt. 2
1980|Blondie|Call Me
1980|AC/DC|Back in Black
1981|Soft Cell|Tainted Love
1981|Journey|Don't Stop Believin'
1981|Phil Collins|In the Air Tonight
1982|Michael Jackson|Billie Jean
1982|Toto|Africa
1982|Survivor|Eye of the Tiger
1982|Dexys Midnight Runners|Come On Eileen
1983|Eurythmics|Sweet Dreams (Are Made of This)
1983|The Police|Every Breath You Take
1983|Cyndi Lauper|Girls Just Want to Have Fun
1983|Nena|99 Luftballons
1983|New Order|Blue Monday
1984|Wham!|Wake Me Up Before You Go-Go
1984|Alphaville|Forever Young
1984|Prince|Purple Rain
1984|Queen|I Want to Break Free
1984|Bronski Beat|Smalltown Boy
1985|a-ha|Take On Me
1985|Tears for Fears|Everybody Wants to Rule the World
1985|Simple Minds|Don't You (Forget About Me)
1985|Modern Talking|You're My Heart, You're My Soul
1986|Europe|The Final Countdown
1986|Bon Jovi|Livin' on a Prayer
1986|Madonna|Papa Don't Preach
1987|Rick Astley|Never Gonna Give You Up
1987|Whitney Houston|I Wanna Dance with Somebody (Who Loves Me)
1987|Guns N' Roses|Sweet Child O' Mine
1988|Bobby McFerrin|Don't Worry Be Happy
1988|Tracy Chapman|Fast Car
1989|Madonna|Like a Prayer
1989|Roxette|The Look
1989|The B-52's|Love Shack
1990|MC Hammer|U Can't Touch This
1990|Sinéad O'Connor|Nothing Compares 2 U
1990|Scorpions|Wind of Change
1990|Snap!|The Power
1991|Nirvana|Smells Like Teen Spirit
1991|R.E.M.|Losing My Religion
1991|Metallica|Enter Sandman
1992|Snap!|Rhythm Is a Dancer
1992|Whitney Houston|I Will Always Love You
1992|Dr. Alban|It's My Life
1992|Ace of Base|All That She Wants
1993|Haddaway|What Is Love
1993|Radiohead|Creep
1993|2 Unlimited|No Limit
1994|The Cranberries|Zombie
1993|Corona|The Rhythm of the Night
1994|Green Day|Basket Case
1994|Mariah Carey|All I Want for Christmas Is You
1995|Coolio|Gangsta's Paradise
1995|Oasis|Wonderwall
1995|Alanis Morissette|Ironic
1995|Robert Miles|Children
1996|Spice Girls|Wannabe
1996|Fugees|Killing Me Softly With His Song
1996|The Prodigy|Firestarter
1997|Aqua|Barbie Girl
1997|The Verve|Bitter Sweet Symphony
1997|Natalie Imbruglia|Torn
1997|Backstreet Boys|Everybody (Backstreet's Back)
1998|Britney Spears|...Baby One More Time
1998|Cher|Believe
1998|Eiffel 65|Blue (Da Ba Dee)
1998|Goo Goo Dolls|Iris
1999|Backstreet Boys|I Want It That Way
1999|Lou Bega|Mambo No. 5
1999|TLC|No Scrubs
1999|Red Hot Chili Peppers|Californication
2000|Bon Jovi|It's My Life
2000|Eminem|The Real Slim Shady
2000|Coldplay|Yellow
2000|Linkin Park|In the End
2000|Daft Punk|One More Time
2001|Kylie Minogue|Can't Get You Out of My Head
2001|Shakira|Whenever, Wherever
2001|Alicia Keys|Fallin'
2002|Eminem|Lose Yourself
2002|Avril Lavigne|Complicated
2002|Las Ketchup|The Ketchup Song
2003|The White Stripes|Seven Nation Army
2003|Beyoncé|Crazy in Love
2003|OutKast|Hey Ya!
2003|The Killers|Mr. Brightside
2003|Evanescence|Bring Me to Life
2003|O-Zone|Dragostea Din Tei
2004|Green Day|Boulevard of Broken Dreams
2004|Usher|Yeah!
2004|Maroon 5|This Love
2005|Gorillaz|Feel Good Inc.
2005|James Blunt|You're Beautiful
2005|The Pussycat Dolls|Don't Cha
2006|Gnarls Barkley|Crazy
2006|Shakira|Hips Don't Lie
2006|Amy Winehouse|Rehab
2006|Justin Timberlake|SexyBack
2007|Rihanna|Umbrella
2007|Timbaland|Apologize
2007|MGMT|Kids
2008|Coldplay|Viva la Vida
2008|Lady Gaga|Poker Face
2008|Katy Perry|I Kissed a Girl
2008|Beyoncé|Single Ladies (Put a Ring on It)
2008|Kings of Leon|Sex on Fire
2009|The Black Eyed Peas|I Gotta Feeling
2009|Lady Gaga|Bad Romance
2009|Jay-Z|Empire State of Mind
2010|Adele|Rolling in the Deep
2010|Bruno Mars|Just the Way You Are
2010|Rihanna|Only Girl (In the World)
2009|Stromae|Alors on danse
2011|LMFAO|Party Rock Anthem
2011|Gotye|Somebody That I Used to Know
2011|Avicii|Levels
2011|Maroon 5|Moves Like Jagger
2012|PSY|Gangnam Style
2011|Carly Rae Jepsen|Call Me Maybe
2012|Macklemore & Ryan Lewis|Thrift Shop
2012|Imagine Dragons|Radioactive
2013|Daft Punk|Get Lucky
2013|Avicii|Wake Me Up
2013|Pharrell Williams|Happy
2013|Lorde|Royals
2013|Miley Cyrus|Wrecking Ball
2013|Hozier|Take Me to Church
2014|Mark Ronson|Uptown Funk
2014|Taylor Swift|Shake It Off
2014|Sia|Chandelier
2014|Meghan Trainor|All About That Bass
2015|Adele|Hello
2015|Justin Bieber|Sorry
2015|Major Lazer|Lean On
2015|The Weeknd|Can't Feel My Face
2015|Drake|Hotline Bling
2016|Rag'n'Bone Man|Human
2016|Sia|Cheap Thrills
2016|Justin Timberlake|Can't Stop the Feeling!
2016|The Chainsmokers|Closer
2017|Ed Sheeran|Shape of You
2017|Luis Fonsi|Despacito
2017|Dua Lipa|New Rules
2017|Portugal. The Man|Feel It Still
2018|Lady Gaga|Shallow
2018|Childish Gambino|This Is America
2018|Ariana Grande|thank u, next
2019|Billie Eilish|bad guy
2019|Tones And I|Dance Monkey
2019|The Weeknd|Blinding Lights
2018|Lil Nas X|Old Town Road
2019|Lizzo|Juice
2020|Dua Lipa|Levitating
2019|Harry Styles|Watermelon Sugar
2020|BTS|Dynamite
2020|Glass Animals|Heat Waves
2021|Olivia Rodrigo|good 4 u
2021|Måneskin|I WANNA BE YOUR SLAVE
2021|Adele|Easy On Me
2021|Ed Sheeran|Bad Habits
2022|Harry Styles|As It Was
2022|Taylor Swift|Anti-Hero
2022|Rosa Linn|SNAP
2022|David Guetta|I'm Good (Blue)
2023|Miley Cyrus|Flowers
2023|Kylie Minogue|Padam Padam
2023|Dua Lipa|Dance The Night
2024|Billie Eilish|BIRDS OF A FEATHER
2024|Sabrina Carpenter|Espresso
2024|Chappell Roan|Good Luck, Babe!
2024|Benson Boone|Beautiful Things
2024|ROSÉ|APT.
2025|Alex Warren|Ordinary
2025|Lady Gaga|Abracadabra
1966|Czerwone Gitary|Nie zadzieraj nosa|pl
1967|Czesław Niemen|Dziwny jest ten świat|pl
1968|Skaldowie|Wszystko mi mówi, że mnie ktoś pokochał|pl
1969|Breakout|Gdybyś kochał, hej|pl
1971|Marek Grechuta|Dni, których nie znamy|pl
1973|Maryla Rodowicz|Małgośka|pl
1974|Anna Jantar|Tyle słońca w całym mieście|pl
1977|Maryla Rodowicz|Kolorowe jarmarki|pl
1978|Maryla Rodowicz|Remedium|pl
1980|Maanam|Boskie Buenos|pl
1981|Perfect|Chcemy być sobą|pl
1981|Perfect|Nie płacz Ewka|pl
1981|Maanam|Cykady na Cykladach|pl
1982|Perfect|Autobiografia|pl
1982|Republika|Biała flaga|pl
1982|Lombard|Przeżyj to sam|pl
1982|Budka Suflera|Jolka, Jolka pamiętasz|pl
1983|Lady Pank|Mniej niż zero|pl
1983|Lady Pank|Kryzysowa narzeczona|pl
1983|Lady Pank|Zamki na piasku|pl
1983|Maanam|Kocham cię, kochanie moje|pl
1983|Urszula|Dmuchawce, latawce, wiatr|pl
1983|Bajm|Józek, nie daruję ci tej nocy|pl
1983|Oddział Zamknięty|Obudź się|pl
1984|Kombi|Słodkiego miłego życia|pl
1984|Maryla Rodowicz|Niech żyje bal|pl
1985|Dżem|Whisky|pl
1987|Kult|Polska|pl
1987|Sztywny Pal Azji|Wieża radości, wieża samotności|pl
1988|Kult|Arahja|pl
1988|Obywatel G.C.|Nie pytaj o Polskę|pl
1989|Dżem|Wehikuł czasu|pl
1989|De Mono|Kochać inaczej|pl
1990|Bajm|Biała armia|pl
1992|Wilki|Son of the Blue Sky|pl
1992|T.Love|King|pl
1993|Hey|Teksański|pl
1993|Ira|Nadzieja|pl
1993|Dżem|Sen o Victorii|pl
1994|Edyta Górniak|To nie ja|pl
1994|Varius Manx|Zanim zrozumiesz|pl
1994|Edyta Bartosiewicz|Sen|pl
1995|Edyta Górniak|Jestem kobietą|pl
1996|Natalia Kukulska|Im więcej ciebie, tym mniej|pl
1996|Anita Lipnicka|Wszystko się może zdarzyć|pl
1996|Justyna Steczkowska|Dziewczyna szamana|pl
1996|Big Cyc|Makumba|pl
1996|O.N.A.|Kiedy powiem sobie dość|pl
1996|Urszula|Konik na biegunach|pl
1997|Budka Suflera|Takie tango|pl
1997|T.Love|Chłopaki nie płaczą|pl
1997|Elektryczne Gitary|Kiler|pl
1997|Boys|Jesteś szalona|pl
1998|Republika|Mamona|pl
1999|Myslovitz|Długość dźwięku samotności|pl
1999|Kayah|Śpij kochanie, śpij|pl
1999|Kayah|Prawy do lewego|pl
1999|Ich Troje|A wszystko to... (bo ciebie kocham)|pl
2000|Golec uOrkiestra|Ściernisco|pl
2000|Brathanki|Czerwone korale|pl
2002|Wilki|Baśka|pl
2003|Sistars|Sutra|pl
2004|Sidney Polak|Otwieram wino|pl
2004|Virgin|Dżaga|pl
2004|Krzysztof Krawczyk|Trudno tak (razem być nam ze sobą)|pl
2006|Kasia Cerekwicka|Na kolana|pl
2007|Feel|A gdy jest już ciemno|pl
2007|Feel|Jak anioła głos|pl
2009|Ewa Farna|Cicho|pl
2010|Star Guard Muffin|Dancehall Queen|pl
2011|Zakopower|Boso|pl
2011|Sylwia Grzeszczak|Sen o przyszłości|pl
2011|Sylwia Grzeszczak|Małe rzeczy|pl
2011|Enej|Radio Hello|pl
2012|Enej|Skrzydlate ręce|pl
2012|Weekend|Ona tańczy dla mnie|pl
2012|LemON|Napraw|pl
2013|Margaret|Thank You Very Much|pl
2013|Dawid Podsiadło|Trójkąty i kwadraty|pl
2013|Donatan|My Słowianie|pl
2014|Akcent|Przez twe oczy zielone|pl
2015|Taco Hemingway|Następna stacja|pl
2017|Sławomir|Miłość w Zakopanem|pl
2018|Dawid Podsiadło|Małomiasteczkowy|pl
2019|Mata|Patointeligencja|pl
2019|Viki Gabor|Superhero|pl
2020|sanah|Szampan|pl
2020|sanah|Melodia|pl
2020|Mata|Schodki|pl
2021|sanah|ale jazz!|pl
2022|Blanka|Solo|pl
`.trim().split('\n').map(l => { const p = l.split('|'); return { y: +p[0], a: p[1], t: p[2], pl: p[3] == 'pl' } });
