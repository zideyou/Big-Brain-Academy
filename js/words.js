/* Thunk! word lists for the English option, one book after another.
   A lesson starts with "# number | title". Every other line is "word = clue". The clues match the meanings taught in the books.
   gaps: a sentence with each word left out. "word | start of the clue" is for a word taught with two meanings. Clues that are already
   sentences with a gap are used as they are.
   alike: words too close in meaning to be right and wrong answers to the same question.
   real: real English words that look like slips, so they are never shown as wrong spellings. */
window.WordLists = {
  books: [
    { id: 'ge1', name: 'GE1', unit: 'Lesson', text: `
# 1 | Greetings
good = nice; not bad
bad = not good
great = very, very good
thank you = You say this when someone helps you
fine = a nice way to say you are OK: "How are you?" "I'm ___."
you = the person I am talking to
I = the word you use for yourself: "___ am a student."
mood = how you feel now, happy or sad
happy = You feel this way when you smile
sad = You feel this way when you cry
# 2 | What's your name?
Mr. = goes before a man's last name: "___ Smith"
meet = to see and know someone for the first time
hello = You say this when you see a friend
my = It belongs to me: "This is ___ book."
your = It belongs to you: "Is this ___ pen?"
goodbye = You say this when you leave
first name = In "Amy Smith", it is "Amy"
last name = In "Amy Smith", it is "Smith"
full name = both parts together, like "Amy Smith", not just "Amy"
spell = to say the letters of a word: C-A-T
# 3 | Give me your book, please.
book = You read it; it has many pages
pencil = You write with it, and you can erase it
eraser = It takes away pencil marks
ruler = You use it to draw straight lines
give = to let someone have something: "___ me the pen."
please = a polite word when you ask for something
stand up = to get on your feet
sit down = to go from your feet to a chair
bring = to come here with something
school = Students go there to learn
# 4 | Do you remember?
pen = You write with it; it has ink
pencil case = a small bag for your pens and erasers
schoolbag = You carry your books to school in it
how = a question word: "___ are you?" "I'm fine."
bus = a long car that carries many people
take out = to move something from inside to outside
put away = "After you play, please ___ your toys in the box."
pick up = to take something from the floor
put down = to stop holding something and leave it on the table
me = "Give it to ___," I say.
# 5 | My Family
father = a man who has a child
mother = a woman who has a child
sister = a girl with the same parents as you
brother = a boy with the same parents as you
grandfather = your father's father or your mother's father
grandmother = your father's mother or your mother's mother
tall = A basketball player is often this
short = not tall
little = not big
house = a building where a family lives
# 6 | What is it?
ball = a round toy you throw or kick
doll = a toy that looks like a baby or a girl
robot = a machine that can move and work like a person
squirt gun = a toy that shoots water
cool = great, and all your friends like it: "Wow! Your new bike looks so ___!"
very = a lot: "It is ___, ___ hot today."
pretty = nice to look at, like a flower
favorite = the one you like most
toy = a thing children play with
move = to go from one place to another
# 7 | Can you count?
one = the number 1
two = the number 2
three = the number 3
four = the number 4
five = the number 5
six = the number 6
seven = the number 7
eight = the number 8
nine = the number 9
ten = the number 10
# 8 | Do you remember?
who = a question word for a person
what = a question word for a thing
like = almost the same as: "It looks ___ a cat."
have = to own something: "I ___ two dogs. They are mine."
can = to know how to: "She ___ swim very well."
count = to say 1, 2, 3, 4...
lucky = Good things happen to you by chance
number = 1, 2 or 3 is one of these
mommy = a child's word for a mother
daddy = a child's word for a father
# 9 | What time is it?
time = A clock tells you this
late = not on time
get up = to leave your bed in the morning
go to bed = what you do at night when you are sleepy
o'clock = "It's three ___." (3:00)
no = not yes
dinner = the meal you eat in the evening
hat = You wear it on your head
hit = to touch something hard with your hand or a bat
wolf = a wild animal that looks like a big gray dog
# 10 | How's the weather?
sunny = The sky is blue and bright
cloudy = The sky is gray and white, with no sun
rainy = Water is falling from the sky all day
go hiking = to take a long walk in the mountains
weather = sunny, rainy, hot or cold
need = must have: "Fish ___ water."
let's = "___ go to the park!" (you and me)
umbrella = You hold it over your head in the rain
raincoat = You wear it to keep your body dry in the rain
rain boots = You wear them on your feet on a wet day
# 11 | Magic Bag
pear = a sweet green or yellow fruit with a narrow top
cookie = a small, flat, sweet snack
apple = a round red or green fruit
egg = A hen lays it
ice cream cone = a cold, sweet snack you hold and lick
orange = a round fruit full of juice; its color has the same name
jam = sweet fruit you put on bread
ant = a very small insect that works hard
English = People in the U.S.A. and the U.K. speak it
teacher = a person who helps students learn at school
# 12 | Do you remember?
Oh, dear! = You say this when something bad happens
it = a word for one thing or one animal
wet = full of water; not dry
sun = It is hot and bright in the day sky
robot = a machine that can move and work like a person
see = You do this with your eyes
hear = You do this with your ears
smell = You do this with your nose
taste = You do this with your tongue
feel = to be happy, sad or sick inside: "I ___ happy today."
# 13 | Is it a cat?
dog = a pet that says "woof"
cat = a pet that says "meow"
bird = an animal with wings and feathers
fish = an animal that lives in water and can't walk
elephant = a very big gray animal with a long nose
pet = an animal you keep at home
shop = a place where you buy things
mop = You clean the floor with it and water
hot = not cold
want = "I'm thirsty. I ___ some water."
# 14 | What color is it?
red = the color of a tomato
yellow = the color of a banana
pink = You get this color from red and white
green = the color of grass
purple = You get this color from red and blue
orange = You get this color from red and yellow
blue = the color of the sky on a sunny day
color = red, blue or green is one of these
sorry = You say this when you do something wrong
picture = You draw it on paper or take it with a camera
# 15 | Which is your dog?
big = An elephant is this; not small
small = A mouse is this; not big
long = A snake's body is this; not short
short = not long
which = a question word: "___ one do you want, this or that?"
animal = a dog, a bird or a tiger
fly = Birds do this in the sky
swim = Fish do this in the water
jump = to go up in the air with your legs
fat = not thin; too heavy
# 16 | Do you remember?
empty = with nothing inside
full = with no more room inside
sir = a polite word for a man: "Yes, ___."
What color = "___ is it?" "It's red."
Here you are. = You say this when you give something to someone
duck = a bird that swims and says "quack"
glass = You drink water from it; you can see through it
kite = a toy that flies in the wind on a string
moon = You see it in the sky at night, and its shape changes
money = You use it to buy things
# 17 | What is this?
swing = You sit on it and go back and forth in a park
see-saw = Two children sit on it; one goes up, one goes down
slide = You climb up and then go down it fast on your bottom
jungle gym = metal bars that children climb on
this = a word for one thing near me
that = a word for one thing far from me
sit = You do this on a chair
kick = to hit a ball with your foot
during = "Don't talk ___ the test."
break time = when students rest and play between classes
# 18 | Days of the Week
Sunday = the day after Saturday
Monday = the day after Sunday
Tuesday = the day after Monday
Wednesday = the day after Tuesday
Thursday = the day after Wednesday
Friday = the day after Thursday
Saturday = the day after Friday
today = this day; not tomorrow
have to = must: "I ___ do my homework."
week = seven days
# 19 | Holidays
Lunar New Year = Children get red envelopes at this time
Moon Festival = a fall holiday: families eat round, sweet cakes together at night
Children's Day = a holiday for boys and girls on April 4
Christmas = December 25
holiday = a special day with no school or work
know = to have the answer in your head
like = to think something is nice: "I ___ ice cream."
moon cake = a round, sweet food that families eat at a fall holiday
barbecue = to cook meat outside over a fire
idea = something you think of: "I have a good ___!"
# 20 | Do you remember?
monkey = an animal that climbs trees and likes bananas
on = touching the top of: "The cup is ___ the table."
there are = "___ two birds in the tree."
after school = the time when classes are over
class = a group of students who learn together
go = to move to another place; not come
help = to do something for someone who needs you
play = to have fun with a game; to make music
piano = It has black and white keys and makes music
watch = to look at something for some time, like TV
# 21 | Breakfast Time
bread = You make a sandwich with two pieces of it
milk = a white drink from a cow
cereal = You put it in a bowl with milk in the morning
pancake = a flat, round cake from a hot pan
juice = a drink made from fruit
congee = soft rice cooked with lots of water
yummy = very good to eat: "This cake is so ___! I want more."
breakfast = the first meal of the day
eating = having food now: "He is ___ a cake."
drinking = having water or milk now: "She is ___ milk."
# 22 | But
boy = a child who will be a man
girl = a child who will be a woman
man = a boy becomes this when he grows up
woman = a girl becomes this when she grows up
but = "I like dogs, ___ I don't like cats."
twins = two children born to one mother on the same day
opposite = "Big" and "small" are ___ words
cap = You wear it on your head to play baseball
thin = not fat
ugly = not pretty
# 23 | Where is she?
car = a machine with four wheels that a family rides in
bicycle = It has two wheels, and you ride it with your legs
motorcycle = a big, fast machine with two wheels and an engine
scooter = a small, light motorbike; many people in Taiwan ride it
truck = a big car that carries heavy things
where = a question word for a place
look at = to turn your eyes to something: "___ the board!"
in = not out of: "The toy is ___ the box. Open it and see!"
over = higher than, but not touching: "The plane flies ___ the house."
under = lower than: "The cat sleeps ___ the table."
# 24 | Do you remember?
candy = a small, sweet thing that is bad for your teeth
lollipop = a sweet, hard ball on a stick
fries = long, thin pieces of hot potato
pizza = a round, flat food from Italy with cheese on top
sandwich = two pieces of bread with food between them
hamburger = a round bread with meat inside
for = not from: "This gift is ___ you. Open it!"
desk = You sit at it to study or write
chair = You sit on it
about = "This book is ___ animals."
# 25 | Show Me
handkerchief = a small cloth for your nose or hands
tissue paper = soft and thin; you clean your nose with it
fingernails = the hard parts at the ends of your fingers
homework = school work you do after school
good morning = You say this before noon
show = to let someone see something
clean = not dirty
forgot = did not remember
test = questions a teacher uses to see what you know
box = You put things in it; it often has four sides
# 26 | What is he?
teacher = a person who helps students learn at school
student = a person who learns at school
doctor = a person who helps sick people get better
nurse = a person who works with a doctor and cares for sick people
too = "I like it, ___!" (me also)
old = not young
think = to use your head: "I ___ it is right."
deep = far down, like the sea
ride = You do this with a bike or a horse
cute = Babies and small puppies look this way
# 27 | Is she a policewoman?
policeman = a man who catches bad people
policewoman = a woman who catches bad people
actor = a man who works in movies
actress = a woman who works in movies
strong = can lift heavy things
nice = kind to other people
run = to move very fast on your feet
fast = not slow
so = "It rained, ___ we stayed home."
mean = not kind to other people
# 28 | Do you remember?
driver = a person who makes a car or bus go
listen = to use your ears: "___ to the teacher!"
bee = a yellow and black insect that makes honey
lake = a lot of water with land all around it
game = You play it for fun, and you win or lose
hide = to go where no one can see you
wide = very big from one side to the other
rope = a long, strong, thick string
hope = to want something good to happen
mute = with no sound; not able to speak
` },
    { id: 'ge2', name: 'GE2', unit: 'Lesson', text: `
# 1 | What's his name?
uncle = your father's or mother's brother
aunt = your father's or mother's sister
son = a boy child of a mom and dad
daughter = a girl child of a mom and dad
cousin = the child of your aunt or uncle
name = what people call you
he = a word for a boy or a man
she = a word for a girl or a woman
look = to use your eyes to see something
family = your parents, brothers and sisters
# 2 | What's he like?
young = not old
happy = You feel this way when you smile
strong = can lift heavy things
old = not young
sad = You feel this way when you cry
weak = not strong
friend = a person you like and play with
best = better than all the others
who = a question word for a person
yes = not no
# 3 | May I drink some water?
eat = to put food in your mouth
drink = to put water or milk in your mouth
read = to look at words in a book and understand them
draw = to make a picture with a pencil
hungry = You want food
thirsty = You want water
hot = not cold
cold = not hot
homework = school work you do after school
juice = a drink made from fruit
# 4 | Do you remember?
father = a man who has a child
mother = a woman who has a child
brother = a boy with the same parents as you
sister = a girl with the same parents as you
short = not tall
tall = A basketball player is often this
fast = not slow
slow = A turtle walks this way; not fast
catch = to get a flying ball with your hands
throw = to make a ball fly from your hand
# 5 | Open your book, please.
open = not close: "___ the door and come in."
close = to shut: "___ the door, please."
go = to move to another place; not come
come = to move here; not go
stand up = to get on your feet
sit down = to go from your feet to a chair
door = You open it to go into a room
now = at this time; not later
should = "You are sick. You ___ see a doctor."
children = young boys and girls
# 6 | Are they tigers?
penguin = a black and white bird that swims but can't fly
giraffe = the animal with a very long neck
koala = a gray animal from Australia that sleeps in trees
lion = a big cat; the male has long hair around its face
tiger = a big orange cat with black stripes
bear = a big, heavy animal that likes honey
those = a word for many things far from me
animal = a dog, a bird or a tiger
zoo = You go there to see lions, monkeys and bears
these = a word for many things near me
# 7 | Where is my towel?
swimsuit = You wear it in the pool
umbrella = You hold it over your head in the rain
towel = You dry your body with it
suntan lotion = You put it on your skin so the sun can't burn you
sunglasses = You wear them on your eyes on bright days
behind = at the back of
beside = next to
where = a question word for a place
head = the top part of your body, with your face and hair
wear = to have clothes on your body
# 8 | Do you remember?
panda = a black and white animal that eats bamboo
elephant = a very big gray animal with a long nose
wolf = a wild animal that looks like a big gray dog
afraid = You feel this way when you see a ghost
dog = a pet that says "woof"
chair = You sit on it
note = a sign for one sound in music
cut = to use a knife or scissors
table = A family eats dinner at it
ride = You do this with a bike or a horse
# 9 | What are you looking at?
star = a small light in the night sky
sun = It is hot and bright in the day sky
moon = You see it in the sky at night, and its shape changes
comet = a space thing with a long, bright tail
meteor shower = many shooting stars on one night
telescope = You look through it to see far stars
sky = Look up outside! It is blue in the day
wonder = to want to know: "I ___ who she is."
can = to know how to: "She ___ swim very well."
diamond = a very hard, clear stone in some rings
# 10 | Whose hat is this?
tie = A man wears it around his neck with a suit
socks = You wear them inside your shoes
shoes = You wear them on your feet to go out
glasses = You wear them on your eyes to see better
coat = You wear it over your clothes on cold days
hat = You wear it on your head
smelly = Old socks can be this; bad for your nose
belt = You wear it around your middle to hold up your pants
whose = "___ bag is this?" "It's Amy's."
my = It belongs to me: "This is ___ book."
# 11 | What are you wearing?
shirt = You wear it on the top of your body; it has buttons
skirt = A girl wears it from her middle to her knees
dress = a girl's top and skirt in one piece
blouse = a shirt for a girl or a woman
pants = They cover both your legs
shorts = You wear them on your legs in summer; they stop at the knee
baby = a very, very young child
today = this day; not tomorrow
birthday suit = a funny name for wearing no clothes
woman = a girl becomes this when she grows up
# 12 | Do you remember?
wearing = having clothes on now: "She is ___ a red dress."
yellow = the color of a banana
color = red, blue or green is one of these
looking at = using your eyes now: "He is ___ the picture."
It is = "What's this?" "___ a cat."
They are = "Who are the boys?" "___ my friends."
flag = Every country has one, with its own colors
class = a group of students who learn together
words = You use them to speak and write
fill in = to write the answer in an empty space
# 13 | What are these?
banana = a long yellow fruit that monkeys like
papaya = a big orange fruit with many small black seeds
watermelon = a very big fruit, green outside and red inside
guava = a green fruit, hard and white or pink inside
grapes = small, round, purple or green fruit; many grow together
fruit = apples, bananas and oranges
like = to think something is nice: "I ___ ice cream."
heavy = hard to lift; not light
bag = You carry things in it
orange = a round fruit full of juice; its color has the same name
# 14 | Where are my mangoes?
watches = People wear them on their arms to tell the time
brushes = You use them to make your hair neat
mangoes = sweet yellow or red summer fruit with one big seed
boxes = You put things in them when you move house
bathroom = the room where you wash
breakfast = the first meal of the day
time = A clock tells you this
school = Students go there to learn
hurry up = to move or do things faster: "___! We are late!"
glasses = You drink from them, and they can break
# 15 | What are they?
prince = the son of a king
princess = the daughter of a king
witch = a woman with a black hat who does magic
monster = a big, scary thing in stories
handsome = A good-looking man is this
ugly = not pretty
cute = Babies and small puppies look this way
grow up = to become a man or a woman
astronaut = a person who goes into space
artist = a person who paints pictures
# 16 | Do you remember?
this = a word for one thing near me
that = a word for one thing far from me
under = lower than: "The cat sleeps ___ the table."
between = "B is ___ A and C."
wish = You make this before you blow out birthday candles
when = a question word for a time
cash = paper money and coins, not a card
math = You learn about numbers in this class
chin = the part of your face under your mouth
thick = A big dictionary is this; not thin
# 17 | There is a crab.
sea shell = a pretty, hard thing you find on the sand
crab = a sea animal that walks sideways
sea gull = a white bird that lives near the ocean
rock = a hard thing on the ground; you can't eat it
sand castle = You build it at the beach
beach = the place with sand next to the ocean
beautiful = very, very pretty
help = to do something for someone who needs you
sunny = The sky is blue and bright
very = a lot: "It is ___, ___ hot today."
# 18 | What do you have?
sticker = a small picture you put on your notebook
stamp = You put it on a letter before you mail it
coin = a small, round piece of metal money
marble = a small glass ball that children play with
any = "Do you have ___ pets?" "No, I don't."
have = to own something: "I ___ two dogs. They are mine."
collect = to get and keep many things, like stamps
but = "I like dogs, ___ I don't like cats."
train = It is very long and runs on a railway
gray = the color of an elephant
# 19 | How many stickers do you have?
eleven = the number 11
twelve = the number 12
thirteen = the number 13
fourteen = the number 14
fifteen = the number 15
sixteen = the number 16
seventeen = the number 17
eighteen = the number 18
nineteen = the number 19
twenty = the number 20
# 20 | Do you remember?
triangle = a shape with three sides
circle = a round shape
square = a shape with four sides, all the same, like a box
heart = a shape that means love
how many = "___ pens do you have?" "Two."
count = to say 1, 2, 3, 4...
diamond = a red shape on playing cards, with four points
hard = A rock is this; not soft
soft = A pillow is this; not hard
sheep = a white animal that gives us wool
# 21 | Where are you?
living room = the place at home where the family sits and watches TV
kitchen = the room where you make food
dining room = the place at home where you eat dinner
bedroom = the room where you sleep
take a shower = to wash your body under falling water
cook = to make food hot and ready to eat
home = the place where you live
sleep = You do this in bed at night
boat = It carries people on water
show = to let someone see something
# 22 | Do this! Do that!
wake up = to stop sleeping
comb = to make your hair neat with a thin tool with teeth
brush = You do this to your teeth every morning and night
quickly = in a fast way
hair = It grows on your head
put on = to get into your clothes or shoes
face = Your eyes, nose and mouth are on it
clothes = shirts, pants and dresses
late = not on time
nag = to say "Do it! Do it!" again and again
# 23 | I would like a hamburger.
hamburger = a round bread with meat inside
fried chicken = hot, crispy meat from a bird, cooked in oil
chicken nuggets = small pieces of crispy meat that you dip in sauce
corn soup = a hot, yellow food in a bowl; you eat it with a spoon
coke = a sweet, brown, cold drink with bubbles
coffee = a hot, brown drink that wakes adults up
large = very big: a "___" drink is bigger than a medium one
meal = breakfast, lunch or dinner
small = A mouse is this; not big
iced = very cold, for a drink: "___ tea"
# 24 | Do you remember?
castle = A king and queen live in this big, old building
woods = a place with many trees
mean = not kind to other people
tired = You feel this way when you need to rest
run away = to leave a place fast because you are afraid
save = to help someone get out of danger
ever after = "They lived happily ___."
food = You eat it when you are hungry
of course = You say this to mean "yes, no problem": "Can you help me?" "___!"
nice = kind to other people
# 25 | Where do you come from?
the U.S.A. = a big country; New York is there
Canada = the country north of the U.S.A.
England = the country where London is
France = the country where Paris is
Japan = the country where Tokyo is
Taiwan = the island where Taipei is
world = all the countries and all the people
visit = to go and see a person or a place
cowboy = a man with a big hat who rides a horse and works with cows
president = the leader of a country
# 26 | Count to 60.
thirty = the number 30
forty = the number 40
fifty = the number 50
sixty = the number 60
minutes = There are 60 of these in one hour
every day = Monday, Tuesday, Wednesday... all of them
good night = You say this before you go to sleep
hour = 60 minutes
white = the color of snow
black = the color of the sky at night
# 27 | It's Christmas!
Santa Claus = a fat man in red who gives gifts to children
reindeer = the animals that pull Santa's sleigh
sleigh = You ride in it over the snow; it has no wheels
Merry Christmas = You say this on December 25
Christmas tree = It has lights, and a star on top, in December
decorate = to put pretty things on something
doll = a toy that looks like a baby or a girl
snowman = You make it in winter; it has a carrot nose
present = something you give a friend on a birthday
toy = a thing children play with
# 28 | Do you remember?
French = from France
come from = "I ___ Taiwan. I was born there."
cap = You wear it on your head to play baseball
shop = a place where you buy things
bill = a paper that tells you how much to pay
clock = It is on the wall and tells the time
road = Cars drive on it
mail = letters and packages
review = to study old lessons again
which = a question word: "___ one do you want, this or that?"
` },
    { id: 'beg', name: 'Beginners', unit: 'Unit', text: `
# 4
big = An elephant is this; not small
bad = not good
bag = You carry things in it
bed = You sleep in it
dad = a man who has a child
six = the number 6
us = you and me: "Come and play with ___!"
# 5
egg = A hen lays it
dog = a pet that says "woof"
leg = You have two of these, and you walk with them
kick = to hit a ball with your foot
fat = not thin; too heavy
you = the person I am talking to
# 6
ham = pink meat from a pig, often in a sandwich
and = "You ___ I are friends."
in = not out of: "The toy is ___ the box. Open it and see!"
on = touching the top of: "The cup is ___ the table."
mom = a woman who has a child
but = "I like dogs, ___ I don't like cats."
# 7
fan = It moves the air and keeps you cool in summer
hand = It has five fingers
milk = a white drink from a cow
jam = sweet fruit you put on bread
book = You read it; it has many pages
good = nice; not bad
# 8
red = the color of a tomato
pen = You write with it; it has ink
cap = You wear it on your head to play baseball
pig = a fat pink farm animal that says "oink"
apple = a round red or green fruit
cut = to use a knife or scissors
# 9
girl = a child who will be a woman
bird = an animal with wings and feathers
ten = the number 10
sit = You do this on a chair
sad = You feel this way when you cry
bus = a long car that carries many people
not = "A cat is ___ a dog."
# 10
hat = You wear it on your head
hot = not cold
cat = a pet that says "meow"
desk = You sit at it to study or write
cup = You drink tea or milk from it
win = to be first in a game; not lose
cub = a baby bear
# 11
hen = a mother bird on a farm that lays eggs
job = the work a person does for money
sun = It is hot and bright in the day sky
or = "Do you want tea ___ milk?"
vote = to choose a leader by raising your hand or with paper
cube = a shape like a box with six same sides
room = a part of a house with walls and a door
# 12
box = You put things in it; it often has four sides
boy = a child who will be a man
yes = not no
my = It belongs to me: "This is ___ book."
fork = You eat with it; it has three or four points
name = what people call you
moon = You see it in the sky at night, and its shape changes
# 13
game = You play it for fun, and you win or lose
cake = a sweet food with candles on your birthday
bee = a yellow and black insect that makes honey
see = You do this with your eyes
tree = a tall plant with leaves and branches
week = seven days
cute = Babies and small puppies look this way
bone = Dogs love to eat this hard, white thing
# 14
time = A clock tells you this
like = to think something is nice: "I ___ ice cream."
five = the number 5
boat = It carries people on water
rope = a long, strong, thick string
tube = a long, round thing with a hole in it; toothpaste comes in one
mute = with no sound; not able to speak
` },
    { id: 'lll1', name: 'LLL1', unit: 'Lesson', text: `
# 1
one = the number 1
meet = to see and know someone for the first time
class = a group of students who learn together
here = in this place, not there
red = the color of a tomato
pen = You write with it; it has ink
English = People in the U.S.A. and the U.K. speak it
teacher = a person who helps students learn at school
# 2
two = the number 2
blue = the color of the sky on a sunny day
book = You read it; it has many pages
green = the color of grass
pink = You get this color from red and white
purple = You get this color from red and blue
pencil = You write with it, and you can erase it
miss = a word before a woman teacher's name; also, to be sad because a friend is far away
# 3
three = the number 3
cap = You wear it on your head to play baseball
come = to move here; not go
his = It belongs to him: "This is ___ hat."
please = a polite word when you ask for something
yes = not no
this = a word for one thing near me
whose = "___ bag is this?" "It's Amy's."
# 4
four = the number 4
brown = the color of chocolate
eraser = It takes away pencil marks
ruler = You use it to draw straight lines
schoolbag = You carry your books to school in it
yellow = the color of a banana
best = better than all the others
friend = a person you like and play with
# 5
five = the number 5
ball = a round toy you throw or kick
kick = to hit a ball with your foot
look = to use your eyes to see something
sorry = You say this when you do something wrong
your = It belongs to you: "Is this ___ pen?"
no = not yes
thank = "___ you for your help!"
# 6
six = the number 6
basket = You carry fruit or eggs in it; it has a handle
chair = You sit on it
desk = You sit at it to study or write
umbrella = You hold it over your head in the rain
bicycle = It has two wheels, and you ride it with your legs
pencil case = a small bag for your pens and erasers
grade = a year at school: "I am in third ___."
# 7
seven = the number 7
boy = a child who will be a man
brother = a boy with the same parents as you
girl = a child who will be a woman
my = It belongs to me: "This is ___ book."
look out = "___! A car is coming!"
that = a word for one thing far from me
with = together, not alone: "I go to school ___ my sister."
# 8
eight = the number 8
man = a boy becomes this when he grows up
sister = a girl with the same parents as you
woman = a girl becomes this when she grows up
he = a word for a boy or a man
father = a man who has a child
mother = a woman who has a child
name = what people call you
# 9
nine = the number 9
hello = You say this when you see a friend
hungry = You want food
ready = "Are you ___?" "Yes, let's start!"
tea = a hot drink made from leaves
very = a lot: "It is ___, ___ hot today."
I = the word you use for yourself: "___ am a student."
hi = a short, friendly word when you meet a friend
# 10
ten = the number 10
dirty = not clean
cold = not hot
sleeping = having a rest in bed now with eyes closed
hot = not cold
drinking = having water or milk now: "She is ___ milk."
tired = You feel this way when you need to rest
eating = having food now: "He is ___ a cake."
# 11
eleven = the number 11
car = a machine with four wheels that a family rides in
in = not out of: "The toy is ___ the box. Open it and see!"
nice = good: "Have a ___ day!"
on = touching the top of: "The cup is ___ the table."
picture = You draw it on paper or take it with a camera
what's = "___ this?" "It's a pen."
who's = "___ that man?" "He's my uncle."
# 12
twelve = the number 12
black = the color of the sky at night
gray = the color of an elephant
table = A family eats dinner at it
white = the color of snow
breakfast = the first meal of the day
lunch = the meal you eat at noon
dinner = the meal you eat in the evening
# 13
thirteen = the number 13
a / an = "I have ___ dog and ___ apple."
eat = to put food in your mouth
egg = A hen lays it
dish = You put food on it
empty = with nothing inside
listen = to use your ears: "___ to the teacher!"
put = to move a thing to a place and leave it there: "___ the book on the desk."
# 14
fourteen = the number 14
apple = a round red or green fruit
eggcup = a small cup that holds a boiled egg
orange = a round fruit full of juice; its color has the same name
school = Students go there to learn
ice cream = a cold, sweet food; you can get chocolate or vanilla
gift = something you give a friend on a birthday
ice cream cone = a cold, sweet snack you hold and lick
# 15
fifteen = the number 15
actor = a man who works in movies
actress = a woman who works in movies
funny = It makes you laugh
hat = You wear it on your head
knock = to hit a door with your hand before you go in
put on = to get into your clothes or shoes
shoe = You wear one on each foot
# 16
sixteen = the number 16
cat = a pet that says "meow"
dog = a pet that says "woof"
mailman = a man who brings letters to your house
policeman = a man who catches bad people
policewoman = a woman who catches bad people
schoolboy = a boy who goes to school
schoolgirl = a girl who goes to school
# 17
seventeen = the number 17
fat = not thin; too heavy
give = to let someone have something: "___ me the pen."
name = what people call you
new = not old; just made or just bought
which = a question word: "___ one do you want, this or that?"
tall = A basketball player is often this
short = not tall; not long
# 18
eighteen = the number 18
lazy = A person who doesn't like to work is this
clever = good at learning; smart
thin = not fat; not thick
old = not young; not new
young = not old
handsome = A good-looking man is this
beautiful = very, very pretty
# 19
nineteen = the number 19
see = You do this with your eyes
open = not close: "___ the door and come in."
banana = a long yellow fruit that monkeys like
it = a word for one thing or one animal
P.E. = You run and play sports in this class
bag = You carry things or books in it
math = You learn about numbers in this class
# 20
big = An elephant is this; not small
small = A mouse is this; not big
heavy = hard to lift; not light
light = not heavy; easy to lift
long = A snake's body is this; not short
full = with no more room inside
thick = A big dictionary is this; not thin
empty = with nothing inside
# 21
come = to move here; not go
my = It belongs to me: "This is ___ book."
side = A square has four of these; left or right
pull = to move something toward you; not push
or = "Do you want tea ___ milk?"
nationality = "What's your ___?" "I'm Japanese."
German = from Germany; the language people speak there
French = from France; the language people speak there
# 22
flag = Every country has one, with its own colors
American = from the U.S.A.
Italian = from Italy; the language people speak there
English = from England; the language people speak there
England = the country where London is
Germany = the country where Berlin is
France = the country where Paris is
Italy = the country where Rome is; pizza comes from there
# 23
box = You put things in it; it often has four sides
one = "I have two pens. You can take ___." (1)
me = "Give it to ___," I say.
not = "A cat is ___ a dog."
Jack-in-the-box = a toy; you open it and a funny man jumps out
language = English, Chinese or Japanese
speak = to talk: "Do you ___ English?"
place = a park, a school or a shop is one
# 24
cup = You drink tea or milk from it
get = to have something that someone gives you
get up = to leave your bed in the morning
visit = to go and see a person or a place
come from = "I ___ Taiwan. I was born there."
Taiwan = the island where Taipei is
country = Japan or France; also a place with farms, far from the city
city = a big place with many people and tall buildings
# 25
at = a short word for a place or a time: "I am ___ home." "Come ___ six."
bill = a paper that tells you how much to pay
door = You open it to go into a room
letter = You write it, put it in an envelope and mail it
there's = "___ a cat on the bed."
how many = "___ pens do you have?" "Two."
room = a part of a house with walls and a door
house = a building where a family lives
# 26
near = close to; not far from
shop = a place where you buy things
street = a road in a city with shops and houses on its sides
cheese = yellow food made from milk; mice love it
sandwich = two pieces of bread with food between them
make = to build or cook something: "Mom will ___ a cake for my birthday."
ketchup = a red sauce for fries
beef = meat from a cow
tomato = a round, red vegetable or fruit
yummy = very good to eat: "This cake is so ___! I want more."
# 27
color = red, blue or green is one of these
locker = a tall metal box at school where you keep your things
these = a word for many things near me
flag = Every country has one, with its own colors
Thank you. = You say this when someone gives you something nice
P.E. teacher = a person who teaches sports at school
box = You put things in it; it often has four sides
fish = an animal that lives in water and can't walk
floor = You walk on it inside a room
sleep = You do this in bed at night
# 28
on top of = at the highest place: "The star is ___ the Christmas tree."
in back of = behind
next to = beside
in front of = not behind: "The teacher stands ___ the class."
under = lower than: "The cat sleeps ___ the table."
spider = a small animal with eight legs
time = A clock tells you this
water = Fish live in it, and you drink it
web = a spider makes this to catch insects
house = a building where a family lives
# 29
at once = right now; without waiting
clean = not dirty; to take away the dirt
dirty = not clean
hands = You have two of these, with ten fingers
now = at this time; not later
show = to let someone see something
they = a word for two or more people
towel = You dry your body with it
wash = to make something clean with water and soap
go = to move to another place; not come
# 30
thirty = the number 30
her = It belongs to a girl: "This is ___ skirt."
exercise book = You write your homework in it
room = a part of a house with walls and a door
mess = when things are all over the floor: "Your room is a ___! Clean it up!"
happy = You feel this way when you smile
mad = angry
put = to move a thing to a place and leave it there: "___ the book on the desk."
mom = a woman who has a child
clothes = shirts, pants and dresses
# 31
coin = a small, round piece of metal money
heads = the front of a coin
our = It belongs to you and me: "This is ___ house."
tails = the back of a coin
their = It belongs to them: "This is ___ house."
favorite = the one you like most
holiday = a special day with no school or work
grape = a small, round, purple or green fruit
grocery = a shop that sells food and things for the home
hungry = You want food
# 32
its = "The dog is eating ___ food."
my = It belongs to me: "This is ___ book."
bread = You make a sandwich with two pieces of it
store = a place where you buy things
buy = to give money and get something
laugh = "Ha ha ha!" You do this when something is funny
cry = Water comes from your eyes when you do this
angry = You feel this way when someone breaks your toy
scared = You feel this way when you see a ghost
plane = It flies in the sky and carries people
# 33
sit down = to go from your feet to a chair
those = a word for many things far from me
tight = not loose: "These shoes are too small and ___! My feet hurt!"
try on = to put on clothes in a shop to see if they are OK
just right = not too big and not too small
lady = a polite word for a woman
learn = to get to know something new
English = from England; the language people speak there
study = to read books before a test
dress = a girl's top and skirt in one piece
# 34
soccer = a game with a black and white ball; you can't use your hands
warm = a little hot, but nice
dinner = the meal you eat in the evening
food = You eat it when you are hungry
win = to be first in a game; not lose
lose = not win
buy = to give money and get something
sell = to give something and get money
often = many times: "I ___ play here."
apple = a round red or green fruit
# 35
pretty = nice to look at, like a flower
stamp = You put it on a letter before you mail it
then = "If you are tired, ___ go to bed."
two = the number 2
collect = to get and keep many things, like stamps
hear = You do this with your ears
noise = a loud, bad sound
bus = a long car that carries many people
bus stop = the place where you wait to ride to school
wait = to stay in one place until someone or something comes
# 36
stingy = A person who never wants to give or pay is this
generous = A person who loves to give things to others is this
a little = not much: "I speak ___ English."
a lot = very much: "Thanks ___!"
park = a green place where you walk, play and see trees
people = men, women and children
show = to let someone see something
ticket = You buy it before you see a movie or take a train
get on = to go into a bus or train
get off = to leave a bus or train
# 37
happy = You feel this way when you smile
student = a person who learns at school
twins = two children born to one mother on the same day
how many = "___ pens do you have?" "Two."
popcorn = a white snack you eat at the movies
push = to move something away from you; not pull
child = a young boy or girl
chair = You sit on it
children = young boys and girls
sad = You feel this way when you cry
# 38
he's = "Who's that boy?" "___ my brother."
policeman = a man who catches bad people
policemen = men who catch bad people
robot = a machine that can move and work like a person
policewomen = women who catch bad people
bowl = You put rice or soup in it
blanket = a big, warm cloth on your bed
look for = to try to find
play = to have fun with a game
toy = a thing children play with
# 39
hard = A rock is this; not soft
rag = an old cloth you use to clean the table
instead = "No tea? I'll have milk ___."
package = a box that comes to you in the mail
leave alone = "Don't touch the dog! ___ him ___!"
Hurry up! = "Be quick! We're late!"
quickly = in a fast way
put in = to move something from outside to inside
pocket money = a little cash your parents give you every week
pocket = a small bag in your pants or coat
# 40
forty = the number 40
take out = to move something from inside to outside
drink = to put water or milk in your mouth
flower = a rose is one; it is pretty and smells good
fly = Birds do this in the sky
bee = a yellow and black insect that makes honey
garden = a place at home where you grow flowers
purple = You get this color from red and blue
land = to come down from the sky to the ground
full = with no more room inside; not hungry any more
# 41
bell = It goes "ding dong" when class starts
both = two together: "I like ___ cats and dogs."
time = A clock tells you this
late = not on time
playground = the place at school where children run and play
principal = the leader of a school
classroom = the room where you have lessons
sweet = Sugar and candy taste like this
bike = It has two wheels, and you ride it with your legs
every day = Monday, Tuesday, Wednesday... all of them
# 42
thirsty = You want water
because = "I'm happy ___ it's my birthday."
fast = not slow
hole = an empty space in the ground or in a sock
ride = You do this with a bike or a horse
ring = to make a bell sound; you wear it on your finger
wheel = A car has four of these
again = one more time
outside = not in a building
tell = to say something to a person: "Please ___ me your name."
# 43
asleep = not awake
breakfast = the first meal of the day
holiday = a special day with no school or work
wake up = to stop sleeping
o'clock = "It's three ___." (3:00)
perhaps = maybe
quiet = not noisy: "Shh! Be ___!"
still = "It's 11 p.m., and he is ___ working."
today = this day; not tomorrow
upstairs = on a higher floor of the house
# 44
animal = a dog, a bird or a tiger
men = more than one man
mailmen = men who bring letters to your house
women = more than one woman
lazybones = a funny name for someone who never wants to work
person = a man, a woman or a child
tree = a tall plant with leaves and branches
bird = an animal with wings and feathers
yard = the open space around a house, often with grass
window = You can look outside through it; it is made of glass
# 45
all = every one of them
candy = a small, sweet thing that is bad for your teeth
each = every one: "___ student has a book."
how much = "___ is it?" "It's ten dollars."
lollipop = a sweet, hard ball on a stick
dollar = money in the U.S.A.: $1
come = to move here; not go
open = not close: "___ the door and come in."
bread = You make a sandwich with two pieces of it
baby = a very, very young child
# 46
cookie = a small, flat, sweet snack
him = "I know that boy. I like ___."
them = "I know those boys. I like ___."
us = you and me: "Come and play with ___!"
near = not far
far = a long way away; not near
deep = far down, like the sea
wide = very big from one side to the other
grandfather = your father's father or your mother's father
everyone = all the people
# 47
chocolate = a sweet brown food
count = to say 1, 2, 3, 4...
for = not from: "I made this cake ___ you. Please eat it!"
prize = You get it when you win
right = not wrong; not left
share = to give some of your food or toys to others
there are = "___ two birds in the tree."
free time = when you have no work and can do what you like
after = "Tuesday comes ___ Monday."
before = "Monday comes ___ Tuesday."
# 48
twenty = the number 20
eight = the number 8
five = the number 5
four = the number 4
six = the number 6
seven = the number 7
schoolgirl = a girl who goes to school
three = the number 3
noisy = too loud; not quiet
soccer = a game with a black and white ball; you can't use your hands
# 49
any = "Do you have ___ pets?" "No, I don't."
fine = a nice way to say you are OK: "How are you?" "I'm ___."
mail = to send a letter; letters and packages
mailbox = You put letters in it on the street
minute = sixty seconds
some = a few or a little: "I want ___ rice."
email = a letter you send with a computer
wash = to make something clean with water and soap
brush = You do this to your teeth every morning and night
face = Your eyes, nose and mouth are on it
# 50
fifty = the number 50
gate = a big door in a wall or a fence outside
jar = a glass thing with a lid; you keep jam or cookies in it
refrigerator = a big, cold box that keeps food fresh
shelf = You put books on it; it is on the wall
truck = a big car that carries heavy things
wall = A room has four of these; you put pictures on them
juice = a drink made from fruit
put on = to get into your clothes or shoes
teeth = They are white, and you brush them
# 51
glasses = You wear them on your face to see better
doctor = a person who helps sick people get better
over there = not here: "Look! The bus stop is ___."
near = close to; not far from
here = in this place, not there
under = lower than: "The cat sleeps ___ the table."
newspaper = big pieces of paper that tell you what happened today
perhaps = maybe
pocket = a small bag in your pants or coat
silly = not clever; like a clown
# 52
gate = a big door in a wall or a fence outside
rag = an old cloth you use to clean the table
shelf = You put books or cups on it; it is on the wall
refrigerator = a big, cold box that keeps food fresh
jar = a glass thing with a lid; you keep jam or cookies in it
fridge = a big, cold box that keeps food fresh
truck = a big car that carries heavy things
glass = You drink water from it; windows are made of it
# 53
let's = "___ go to the park!" (you and me)
play = to have fun with a game
hide-and-seek = a game: one child counts to ten and finds the others
count = to say 1, 2, 3, 4...
ready = "Are you ___?" "Yes, let's start!"
can = to know how to: "She ___ swim very well."
behind = at the back of
tree = a tall plant with leaves and branches
beside = next to
funny = strange, or making people laugh
# 54
where = a question word for a place
apartment = a home on one floor of a tall building
bedroom = the room where you sleep
bathroom = the room where you wash
restroom = a toilet in a school or a restaurant
kitchen = the room where you make food
house = a building where a family lives
living room = the place at home where the family sits and watches TV
basement = the room under a house
dining room = the place at home where you eat dinner
# 55
hold = to have something in your hand
kite = a toy that flies in the wind on a string
stand = to be on your feet; not sit
between = "B is ___ A and C."
pull = to move something toward you; not push
like = almost the same as: "It looks ___ a cat."
bird = an animal with wings and feathers
can't = is not able to: "Fish ___ walk."
building = a house, a school or a tower
high = far up: "The kite is ___ in the sky."
# 56
lady = a polite word for a woman
in front of = not behind: "The teacher stands ___ the class."
home = the place where you live
sky = Look up outside! It is blue in the day
pet = an animal you keep at home
bike = It has two wheels, and you ride it with your legs
over = higher than, but not touching: "The plane flies ___ the house."
interesting = not boring: "I love this book. It's so ___!"
# 57
do = to work on something: "I ___ my homework every day."
exercise = to move your body to be strong and healthy
jump = to go up in the air with your legs
together = with each other; not alone
stop = not go: red light!
line = "Stand in a ___, one behind another."
knees = the middle parts of your legs, where they bend
toes = You have ten of these on your feet
# 58
wash = to make something clean with water and soap
face = Your eyes, nose and mouth are on it
close = to shut: "___ the door, please."
airplane = It flies in the sky and carries people
airport = the place where planes land
excuse me = You say this before you ask a stranger something
laugh = "Ha ha ha!" You do this when something is funny
touch = to put your hand on something
# 59
bring = to come here with something
soccer = a game with a black and white ball; you can't use your hands
football = a team sport; in the U.S.A. the ball is brown and not round
all = every one of them
quick = not slow
pass = to give the ball to a friend in a game
goal = The ball goes into the net, and your team gets a point!
lollipop = a sweet, hard ball on a stick
friend = a person you like and play with
restaurant = a place where you pay to eat a meal
# 60
sixty = the number 60
jacket = a short coat
pants = They cover both your legs
socks = You wear them inside your shoes
fork = You eat with it; it has three or four points
plate = a flat, round thing you put food on
spoon = You eat soup with it
knife = You cut food with it
# 61
light = to make a candle or a match start to burn
fire = It is hot and bright, and it burns things
ladder = You climb up and down it to get to high places
dear = the first word in a letter: "___ Amy,"
well = "Do you like it?" "___, I'm not sure."
nest = a bird's home in a tree
chimney = Smoke goes up from a house through it
show = to let someone see something
# 62
moment = a very short time: "Wait a ___, please."
three = the number 3
pretty = nice to look at, like a flower
water = Fish live in it, and you drink it
make = to build or cook something: "Mom will ___ a cake for my birthday."
yard = the open space around a house, often with grass
inside = in a building or a box; not out
street = a road in a city with shops and houses on its sides
# 63
paper = You write on it; it is thin and made from trees
boat = It carries people on water
fill = to put water in a cup until there is no more room
sink = You wash dishes in it in the kitchen
faucet = Water comes out when you turn it
turn on = to make a light or a TV start
fold = to bend paper so one part is on the other part
turn off = to make a light or a TV stop
at once = right now; without waiting
piece = one part or one bit: "a ___ of cake"
# 64
radio = You listen to news and music on it; it has no pictures
coat = You wear it over your clothes on cold days
tooth = one white, hard thing in your mouth
toothache = a pain in your mouth; go to the dentist
bored = "I have nothing to do. I'm ___."
boring = not interesting: "This movie is so ___."
excited = very happy about something fun: "We're going to the zoo! I'm so ___!"
exciting = very fun, so your heart goes fast: "What an ___ game! Everyone is shouting!"
shirt = You wear it on the top of your body; it has buttons
feel = to be happy, sad or sick inside: "I ___ happy today."
# 65
head = the top part of your body, with your face and hair
try = to do something and see if you can: "Don't give up! ___ again!"
easy = not hard to do: 1 + 1 = 2
of course = You say this to mean "yes, no problem": "Can you help me?" "___!"
watch = to look at something for some time, like TV
upside-down = with the top at the bottom, like a sleeping bat
full = with no more room inside; not hungry any more
grass = a green plant on the ground that cows eat
# 66
ride = You do this with a bike or a horse
horse = a big animal that runs fast; people sit on its back
basketball = a game: you throw a big orange ball into a high net
take = to carry something with you: "___ an umbrella with you."
talk = to say things to someone
ear = You hear with it
eye = You see with it
mouth = You eat and speak with it
foot = It is at the end of your leg; you put a shoe on it
feet = You have two of these, and you stand on them
# 67
flat = like a table top; with no hills
tire = the black rubber ring around a wheel
tube = the soft ring full of air inside a bicycle wheel
still = "It's 11 p.m., and he is ___ working."
bubbles = little balls of air in soda or soap water
wheel = A car has four of these
hole = an empty space in the ground or in a sock
basin = You put water in it to wash your face
# 68
seventeen = the number 17
mommy = a child's word for a mother
eighteen = the number 18
daddy = a child's word for a father
tired = You feel this way when you need to rest
family = your parents, brothers and sisters
pump up = to fill a ball or a wheel with air
take off = to stop wearing: "It's hot. ___ your coat ___."
# 69
throw = to make a ball fly from your hand
turn = the time for one person to play: "It's your ___ now."
game = You play it for fun, and you win or lose
stone = a small, hard piece of rock
movie = You watch it on a very big screen
we = "___ are friends." (you and I)
mouse = a small gray animal with a long tail; cats catch it
movie theater = the place where you watch a film on a big screen
# 70
seventy = the number 70
windows = You can look outside through them; they are made of glass
fire station = the place where firefighters and their red trucks stay
museum = a building where you see old things and art
library = a quiet place where you borrow books
post office = the place where you mail letters and buy stamps
bank = a place that keeps your money
police station = You go there to get help when someone steals your things
police officer = a man or woman who catches bad people
hospital = the place where doctors and nurses work
# 71
through = in one side and out the other: "Look at the sky ___ the window."
telescope = You look through it to see far stars
lake = a lot of water with land all around it
pick up = to take something from the floor
stick = a long, thin piece of wood from a tree
happen = "What will ___ next in the story?"
swim = Fish do this in the water
across = from one side to the other side: "Walk ___ the street."
teeth = They are white, and you brush them
back = "I'm leaving now. I'll be ___ at five."
# 72
hill = high land, but not as high as a mountain
run = to move very fast on your feet
jump rope = to hop over a long string again and again
computer = a machine with a screen and a keyboard
office = a room where people work at desks
telephone = You use it at home to talk to people far away
cellphone = a small phone you carry with you
call = to phone someone
# 73
birthday = the day you were born; you get a cake
card = a folded paper with nice words for Christmas
years old = "I am ten ___."
today = this day; not tomorrow
present = something you give a friend on a birthday
say = to speak words: "___ hello to Grandma."
answer = You do this when someone asks you something
ask = to say a question
chocolate = a sweet brown food
made of = "The table is ___ wood."
# 74
fly = Birds do this in the sky
lots of = many or much: "I have ___ toys."
fun = "The party was so much ___!"
find = to see a thing you lost
have = to own something: "I ___ two dogs. They are mine."
great = very, very good
sick = not well; you need a doctor
hurt = to feel pain in your body: "I fell and ___ my knee."
# 75
enjoy = to have a good time doing something
party = People eat, play and dance there on a birthday
wear = to have clothes on your body
eat = to put food in your mouth
cookies = small, flat, sweet snacks
drink = to put water or milk in your mouth
lemonade = a sweet and sour yellow drink
popcorn = a white snack you eat at the movies
# 76
candles = They burn on top of a birthday cake
blow out = to stop a small fire with air from your mouth
cheers = happy shouts for a team or a person
shout = to speak in a very loud voice
hip = People say this two times before "Hurray!"
hurray = "Hip, hip, ___!" You shout this when you are happy
branch = an arm of a tree; leaves grow on it
climb = to go up a tree or a mountain
# 77
store-room = a place in the house for things you don't use now
flashlight = You hold it to see in the dark
right = not wrong
rest = to stop working because you are tired
basketball = a game: you throw a big orange ball into a high net
soccer = a game with a black and white ball; you can't use your hands
tennis = You hit a small yellow ball over a net with a racket
sports = swimming, baseball and running
# 78
quiet = not noisy: "Shh! Be ___!"
only = just; no more than: "I have ___ one dollar."
noise = a loud, bad sound
hear = You do this with your ears
dirty = not clean
sometimes = not always, but not never
river = a long line of water that runs to the sea
fishing = sitting by the water to catch something for dinner
# 79
sugar = white and sweet; you put it in coffee or tea
tea = a hot drink made from leaves
taste = You do this with your tongue
coffee = a hot, brown drink that wakes adults up
any = "Do you have ___ pets?" "No, I don't."
milk = a white drink from a cow
first = number 1 in a line; before all the others
second = number 2 in a line
third = number 3 in a line
about = a little more or less: "It costs ___ ten dollars." Also: "a book ___ dogs"
# 80
eighty = the number 80
teapot = You make a hot drink with leaves in it
bottle = You buy water or juice in it; it has a cap
dance = to move your body to music
doll = a toy that looks like a baby or a girl
different = not the same
nurse = a person who works with a doctor and cares for sick people
away = "The bird flew ___." (not here now)
# 81
help = to do something for someone who needs you
cut = to use a knife or scissors
bread = You make a sandwich with two pieces of it
slices = thin, flat pieces of toast or cake
thick = A big dictionary is this; not thin
bread-knife = You cut toast from a loaf with it
jam = sweet fruit you put on bread
nearly = almost: "It's ___ ten o'clock."
hide = to go where no one can see you
spot = a small round mark, like the black ones on some dogs
# 82
coffee-pot = You make a hot brown drink in it for adults
maybe = "Will it rain?" "___. I'm not sure."
hope = to want something good to happen
hit = to touch something hard with your hand or a bat
hike = to walk a long way in the mountains
sale = Things in the shop cost less money at this time
smell = what your nose tells you: "The flowers ___ so nice!"
flower = a rose is one; it is pretty and smells good
love = to like someone or something very, very much
snowman = You make it in winter; it has a carrot nose
# 83
chalk = a white stick that teachers write with on the blackboard
draw = to make a picture with a pencil
picture = You draw it on paper or take it with a camera
paint = to put color on paper or a wall with a brush
nose = You smell with it
eyes = You see with them
hair = It grows on your head
arm = the part of your body between your shoulder and hand
# 84
ink = the black or blue water inside a pen
can = a metal thing that soda or soup comes in
watermelon = a very big fruit, green outside and red inside
other = not this one: "Here is one sock. Where is the ___ one?"
grape = a small, round, purple or green fruit
pumpkin = a big orange vegetable; people cut a face in it for Halloween
sweet = Sugar and candy taste like this
thing = something you see but can't name: "What's that ___ on the table?"
# 85
take out = to move something from inside to outside
bar = a long, straight piece: "a ___ of chocolate"
right = the opposite of left
left = the opposite of right
music = You listen to it and dance to it
photo = You take it with a camera
kid = a child
juice = a drink made from fruit
more = "This is so good! I want some ___!"
know = to have the answer in your head
# 86
pair = two things that go together: "a ___ of shoes"
need = must have: "Fish ___ water."
nothing = not one thing: "The box is empty. There is ___ in it."
glue = You use it to stick paper together
inside = in a building or a box; not out
lamp = It stands on your desk and gives light
last = after all the others; not first
parent = a mom or a dad
person = a man, a woman or a child
people = men, women and children
# 87
shopping-list = a paper with the names of things you want to buy
cupboard = You keep plates and cups in it in the kitchen
honey = sweet, yellow food that bees make
much = a lot: "I don't have ___ money."
alone = with no one else
bookstore = a shop where you can buy something to read
need = must have: "Fish ___ water."
supermarket = a very big shop for food, with carts
soon = in a short time: "See you ___!"
department store = a very big shop with many floors: clothes, toys and more
# 88
a lot of = many or much: "There are ___ people here."
bowl = You put rice or soup in it
many = a big number of: "He has ___ friends."
banana = a long yellow fruit that monkeys like
little = not much: "We have very ___ milk."
spill = to let water fall out of a cup by accident
few = not many: "Only a ___ students came."
bake = to make bread or cake in an oven
river = a long line of water that runs to the sea
trip = "We took a one-day ___ to the zoo."
# 89
butter = soft yellow food made from milk; you put it on toast
tomato = a round, red vegetable or fruit
flour = white powder you use to make bread and cake
tin = a metal box for food or cookies
be careful = "___! The floor is wet!"
never mind = "I'm sorry!" "___. It's OK."
floor = You walk on it inside a room
market = a place, often outside, where people sell fruit and fish
butterfly = an insect with big, colorful wings
still = "He is ___ sleeping." Also: not moving
# 90
ninety = the number 90
rice = small white food that people in Taiwan eat every day
lemon = a yellow fruit that is very sour
fruit = apples, bananas and oranges
pear = a sweet green or yellow fruit with a narrow top
peach = a soft, sweet, pink fruit with one big seed
toothpaste = You put it on your brush to clean your mouth
carrot = a long orange vegetable that rabbits like
potato = a brown vegetable from the ground; fries are made from it
soap = You wash your hands with it and water
# 91
meat = food from animals, like beef or pork
beans = small seeds you can eat; tofu is made from them
like = to think something is good: "I ___ ice cream."
bite = to cut something with your teeth
meal = breakfast, lunch or dinner
noodles = long, thin food; you eat them with chopsticks
pork = meat from a pig
chicken = a farm bird that lays eggs; also its meat
pie = You bake it with apples inside
salad = a cold dish of green vegetables
# 92
want = "I'm thirsty. I ___ some water."
then = "If you are tired, ___ go to bed."
goodbye = You say this when you leave
bye = a short word you say when you leave
sure = You say this to mean "yes, you can": "Can I sit here?" "___!"
key = You open a locked door with it
duck = a bird that swims and says "quack"
fish = an animal that lives in water and can't walk
dumpling = a small food with meat and vegetables inside a thin skin
cook = a person who makes food; to make food
# 93
buy = to give money and get something
large = very big: a "___" drink is bigger than a medium one
tube = the long, soft thing that toothpaste comes in
small = A mouse is this; not big
money = You use it to buy things
forget = not remember
change = the money you get back when you pay too much
cheese = yellow food made from milk; mice love it
slices = thin, flat pieces of toast or cake
pizza = a round, flat food from Italy with cheese on top
# 94
cube = a piece with six same sides, like ice or sugar
cousin = the child of your aunt or uncle
daughter = a girl child of a mom and dad
grandfather = your father's father or your mother's father
son = a boy child of a mom and dad
grandmother = your father's mother or your mother's mother
uncle = your mother's or father's brother, or your aunt's husband
grandpa = your father's father or your mother's father
aunt = your mother's or father's sister, or your uncle's wife
grandma = your father's mother or your mother's mother
# 95
snow = when cold, white, soft things fall from the sky
buttons = small, round things that close your shirt
pipe = an old man puts it in his mouth to smoke
snowman = You make it in winter; it has a carrot nose
sheep = a white animal that gives us wool
garden = a place at home where you grow flowers
panda = a black and white animal that eats bamboo
lion = a big cat; the male has long hair around its face
hippo = a very big, fat gray animal that lives in rivers
monkey = an animal that climbs trees and likes bananas
# 96
soup = hot food like water with things in it; you use a spoon
vegetables = carrots, cabbages and other healthy green food
bear = a big, heavy animal that likes honey
turtle = a slow animal with a hard shell on its back
elephant = a very big gray animal with a long nose
koala = a gray animal from Australia that sleeps in trees
tiger = a big orange cat with black stripes
zoo = You go there to see lions, monkeys and bears
zebra = an animal like a horse with black and white stripes
rabbit = a small animal with long ears that hops
# 97
time = A clock tells you this
bed = You sleep in it
sleepy = You feel this way when you want to go to bed
television = You watch shows and cartoons on it at home
story = "Once upon a time..." It has a beginning and an end
beef = meat from a cow
when = a question word for a time
yummy = very good to eat: "This cake is so ___! I want more."
how = a question word: "___ are you?" "I'm fine."
why = a question word; you answer it with "because"
# 98
minute = sixty seconds
both = two together: "I like ___ cats and dogs."
fast asleep = in a deep sleep: "Shh! The baby is ___."
fast = not slow
slow = A turtle walks this way; not fast
strong = can lift heavy things
whale = the biggest animal in the sea
who = a question word for a person
what = a question word for a thing
where = a question word for a place
# 99
name = what people call you
French = from France; the language people speak there
map = a picture that shows roads, cities or countries
world = all the countries and all the people
country = Japan, France or Canada is one
from = not to: "I am ___ Taiwan. I was born there."
France = the country where Paris is
capital = the most important city of a country
city = a big place with many people and tall buildings
Paris = the most important city in France
# 100
hundred = the number 100
Chinese = the language people speak in Taiwan and China
England = the country where London is
London = the most important city in England
Italy = the country where Rome is; pizza comes from there
Rome = the most important city in Italy
Germany = the country where Berlin is
Berlin = the most important city in Germany
America = a big country; New York is there
Washington D.C. = the city where the U.S. president lives
# 101
often = many times: "I ___ play here."
careless = not careful; making many mistakes
mistake = something you do wrong, like a wrong answer
laugh = "Ha ha ha!" You do this when something is funny
cover = the front of a book
sometimes = not always, but not never
never = not at any time
work = to do a job: "My parents ___ in an office."
always = every time; all the time
neat = clean, with everything in its place
# 102
early = not late; before the time
well behaved = A child who is good and polite is this
sad = You feel this way when you cry
smart = good at learning and thinking
so = "It rained, ___ we stayed home."
soldier = a person who fights for a country
sofa = a long, soft seat in the living room
hamburger = a round bread with meat inside
French fries = long, thin pieces of hot potato
test = questions a teacher uses to see what you know
# 103
blackboard = The teacher writes on it with chalk
weather = sunny, rainy, hot or cold
spring = the season after winter, when flowers open
warm = a little hot, but nice
summer = the hottest season
cool = a little cold, but nice, like the air in fall
fall = the season when leaves turn red and yellow
best = better than all the others
winter = the coldest season
season = There are four of these in a year
# 104
sunny = The sky is blue and bright
wet = full of water; not dry
dry = not wet
windy = good weather for flying a kite
freezing = very, very cold: zero degrees
T-shirt = a light top with short sleeves and no buttons
sweater = a warm top made of wool
rainbow = seven colors in the sky after the rain
rainy = Water is falling from the sky all day
cloudy = The sky is gray and white, with no sun
# 105
semester = half of a school year
year = twelve months
first = number 1 in a line; before all the others
begin = to start
end = to stop; to be over
second = number 2 in a line
vacation = many days with no school or work, when you can travel
beach = the place with sand next to the ocean
naughty = A child who does bad things and doesn't listen is this
tidy = clean, with everything in its place
# 106
January = the first month of the year
February = the shortest month of the year
March = the month after February
April = the month after March
May = the month after April
June = the month after May
month = There are twelve of these in a year
typhoon = a very strong storm that comes to Taiwan in summer
really = very; in fact: "It is ___ good!"
zero = the number 0
# 107
Britain = the country where London is
north = the top side of a map
south = the bottom side of a map
shine = to give bright light, like the sun
east = The sun comes up on this side
wind = moving air; it makes kites fly
west = The sun goes down on this side
rain = when water falls from the clouds
rise = to go up: "I watched the sun ___ in the morning."
set = to go down: "I watched the sun ___ in the evening."
# 108
rarely = almost never
forest = a place with many trees
July = the month after June
August = the month after July
September = the month after August
October = the month after September
November = the month after October
December = the last month of the year
day = when the sun is up; not night
night = when it is dark and you sleep
# 109
get up = to leave your bed in the morning
every = each one: "I brush my teeth ___ morning."
morning = the first part of the day, before noon
usually = most of the time
stay = to be in one place and not leave
noon = twelve o'clock in the day
lunch = the meal you eat at noon
afternoon = the time between lunch and evening
arrive = to get to a place
evening = the time after the sun goes down, before bed
# 110
housework = washing the dishes and cleaning the rooms
brush = You do this to your teeth every morning and night
shower = You stand under it to wash your body
sing = to make music with your voice
trash = old, dirty things you throw away
song = music with words
singer = a person who makes music with their voice
homework = school work you do after school
sweep = to clean the floor with a broom
sleep = You do this in bed at night
# 111
quarter = fifteen minutes
park = a green place where you walk, play and see trees
past = after the hour: "It's ten ___ six." (6:10)
half = one of two same parts; 30 minutes is this much of an hour
tonight = this evening, before you sleep
snake = a long animal with no legs
climb = to go up a tree or a mountain
speak = to talk: "Do you ___ English?"
live = to have your home in a place: "I ___ in Taipei."
wake up = to stop sleeping
# 112
train = It is very long and runs on a railway
ticket = You buy it before you see a movie or take a train
bus stop = the place where you wait to ride to school
motorcycle = a big, fast machine with two wheels and an engine
station = the place where trains stop and people get on
walk = to go somewhere on foot, not fast
scooter = a small, light motorbike; many people in Taiwan ride it
language = English, Chinese or Japanese
taxi = a yellow car; you pay the driver to take you somewhere
question = You ask this, and you want an answer
# 113
drive = to make a car go
suddenly = very fast, when you don't think it will happen
get out = to leave a car or a taxi
worker = a person who does a job
driver = a person who makes a car or bus go
drum = You hit it with sticks to make music
dream = You see it in your sleep
start = to begin
chase = to run after someone or something
scary = Ghosts and monsters are this
# 114
twenty = the number 20
on time = not late and not early
shoes = You wear them on your feet to go out
shorts = You wear them on your legs in summer; they stop at the knee
skirt = A girl wears it from her middle to her knees
strawberry = a small, sweet, red fruit with tiny seeds outside
star = a small light in the night sky
sport = tennis, basketball or swimming
backyard = the open space behind a house
footprint = the mark you leave when you walk on sand
# 115
Monday = the day after Sunday
terrible = very, very bad
hurry = "I'm late! I'm in a ___!"
Tuesday = the day after Monday
Wednesday = the day after Tuesday
Thursday = the day after Wednesday
piano = It has black and white keys and makes music
Friday = the day after Thursday
way = the road or direction: "Can you tell me the ___ to the station?"
well = in a good way: "She sings very ___." Also: not sick
# 116
Saturday = the day after Friday
Sunday = the day after Saturday
week = seven days
family = your parents, brothers and sisters
spend = "We ___ our summer at the beach every year."
weekend = Saturday and Sunday
paint = artists use it to put color on a picture
picture = You draw it on paper or take it with a camera
# 117
tomorrow = the day after today
going to = will: "I am ___ play tennis later."
yesterday = the day before today
waiter = a man who brings your food in a restaurant
waitress = a woman who brings your food in a restaurant
wait = to stay in one place until someone or something comes
circus = a show with clowns and animals in a big tent
dance = to move your body to music
# 118
forecast = It tells you about tomorrow's weather
instead = "No tea? I'll have milk ___."
skin = It covers all of your body
job = the work a person does for money
welcome = You say this when a guest comes to your house
worry = to think something bad may happen: "Don't ___!"
word = You use it to speak or write; it is made of letters
spell = to say the letters of a word: C-A-T
# 119
clock = It is on the wall and tells the time
work = "The TV is broken. It doesn't ___."
next = the one after this one
watchmaker's = a shop that sells and fixes things that tell time
fix = to make a broken thing OK again
put together = to make one thing from many parts
pieces = the small parts of a broken clock or a toy
will = a word for the future: "It ___ rain tomorrow."
# 120
travel = to go to places far away, often by plane
visit = to go and see a person or a place
mountain = very high land; people climb it
amusement park = a place with fun rides, like Disneyland
robot = a machine that can move and work like a person
wonderful = very, very good
sea = a very big place full of salt water
ship = a very big boat
` },
    { id: 'lll2', name: 'LLL2', unit: 'Lesson', text: `
# 1
clothes = shirts, pants and dresses
downstairs = on a lower floor of the house
quick = not slow
rush = to go somewhere very fast because you are late
number = 1, 2 or 3: "What's your phone ___?" "0912-345-678."
address = It tells the mailman where you live
# 2
helmet = a hard hat for riding a scooter or a bike
score = the points each team has in a game, like 3 to 2
home run = In baseball, the ball flies out of the park!
swing = to move a bat through the air to hit a ball
pitch = to throw the ball to the batter in baseball
# 3
on the way = "I'm ___ to school now. I'll be there soon."
pass = to give the ball to a friend in a game
kitchen = the room where you make food
test = questions a teacher uses to see what you know
fresh = just picked or just made; not old food
history = a class about things that happened long ago
# 4
tell = to say something to a person: "Please ___ me your name."
poem = short lines of writing; the words often sound the same at the end
story = "Once upon a time..." It has a beginning and an end
wood = It comes from trees; tables are often made of it
window = You can look outside through it; it is made of glass
# 5
sunglasses = You wear them on your eyes on bright days
suit = "Red looks great on you. It ___s you."
assistant = a person who helps you in a shop or helps a boss
library = a quiet place where you borrow books
bank = a place that keeps your money
computer = a machine with a screen and a keyboard
restaurant = a place where you pay to eat a meal
# 6
notebook = You write things in it during class
globe = a round map of the world that you can turn
clock = It is on the wall and tells the time
bookshelf = You put many things to read on it
board = The teacher writes on it with chalk
photo = You take it with a camera
size = small, medium or large
huge = very, very big
# 7
lesson = You learn something in this: a piano ___
interesting = not boring: "I love this book. It's so ___!"
lake = a lot of water with land all around it
alien = a living thing from another planet; it may come in a UFO
hiking = taking a long walk in the mountains
fishing = sitting by the water to catch something for dinner
# 8
bridge = You walk or drive over a river on it
garage = You keep your car in it at home
yard = the open space around a house, often with grass
attic = the room at the very top of a house, under the roof
basement = the room under a house
# 9
know = to have the answer in your head
understand = to know what something means
station = the place where trains stop and people get on
tourist = a person who visits a place on a trip and takes photos
stream = a very small river
without = not with: "I drink tea ___ sugar."
boil = Water does this at 100 degrees, with many bubbles
# 10
live = to have your home in a place: "I ___ in Taipei."
absent = not at school today
speak = to talk: "Do you ___ English?"
office = a room where people work at desks
# 11
professor = a teacher at a university
opposite = "The bank is ___ the school, on the other side of the street."
remember = not forget
thing = "I have one more ___ to tell you."
leave = to go away from a place
wife = the woman a man is married to
run after = to chase
shower = a short rain; you also stand under it to wash
notice = to see something and think about it: "Did you ___ her new hat?"
# 12
cupboard = You keep plates and cups in it in the kitchen
hide = to go where no one can see you
hide-and-seek = a game: one child counts to ten and finds the others
take out = to move something from inside to outside
before = "Monday comes ___ Tuesday."
crunch = the noise you make when you bite a hard cookie
# 13
next door = in the house beside yours
gossip = a person who loves to talk about other people's lives
housework = washing the dishes and cleaning the rooms
pajamas = the clothes you wear in bed
finally = at last; after a long time
pen pal = a friend far away; you write letters to each other
send = to mail a letter or a package to someone
side = A square has four of these; left or right
# 14
train = It is very long and runs on a railway
guitar = It has six strings and makes music
post office = the place where you mail letters and buy stamps
garage = You keep your car in it at home
supermarket = a very big shop for food, with carts
# 15
weigh = to find out how heavy something is
myself = "I made this cake all by ___."
scale = You stand on it to see how heavy you are
slot = the thin hole where you put a coin into a machine
ocean = a very big sea, like the Pacific
jet = a very fast plane
heart = It goes "boom, boom" in your chest
# 16
whale = the biggest animal in the sea
imagine = to make a picture in your mind: "Close your eyes and ___!"
stand = to be on your feet; not sit
# 17
glue = You use it to stick paper together
mix = to put two or more things together into one
stir = to move a spoon around and around in a cup
study = to read books before a test
teach = to help people learn something
cactus = a plant with sharp points that grows in the desert
# 18
violin = You hold it under your chin to play music
chess = a board game with a king, a queen and black and white squares
tennis = You hit a small yellow ball over a net with a racket
hug = to put your arms around someone you love
bow = to bend your body to say hello or thank you
healthy = not sick; good for your body
# 19
present = something you give a friend on a birthday
piggy bank = a fat pink animal at home where children save coins
crocodile = a long, green, dangerous animal with a thin V-shaped mouth
alligator = a dangerous river animal with a wide, U-shaped mouth
# 20
mix up = to think A is B by mistake: "I always ___ the twins!"
exactly = 100% right: "It is ___ six o'clock."
lighter = with more white in the color; not darker
darker = with more black in the color
# 21
hang = to put a picture up on the wall
need = must have: "Fish ___ water."
mark = a line or a dot you make to remember a place: "X"
hammer = a tool for hitting nails
nail = a thin, sharp piece of metal you hit into wood
finger = You have five of these on one hand
bandage = a long white cloth you put around a cut
# 22
loaf = a big piece of bread before you cut it
tower = a very tall, thin building, like Taipei 101
ice = very cold, hard water
change = to become different, or make something different
# 23
chilly = a little cold: "It's ___. Put on a jacket."
leak = when water comes out of a small hole by accident
brush = You do this to your teeth every morning and night
paint = the wet color you put on walls
feed = to give food to an animal or a baby
clean = to take away the dirt from a room
# 24
freezing = very, very cold: zero degrees
showery = with short rains again and again during the day
scene = one part of a movie or a play
captain = the leader of a ship
practice = to do something many times to get better at it
choose = to pick the one you want
# 25
band = a group of people who play music together
sound = what your ears tell you: "That ___s great! Let's go!"
hear = You do this with your ears
own = "I have my ___ room. I don't share it."
singer = a person who makes music with their voice
voice = It comes out of your mouth when you speak or sing
member = one person in a club or a team
lucky = Good things happen to you by chance
# 26
sour = A lemon tastes like this
bitter = Black coffee tastes like this
sweet = Sugar and candy taste like this
smell = what your nose tells you: "The flowers ___ so nice!"
loud = with a lot of noise; not quiet
soft = A pillow is this; not hard
metal = gold, silver or iron
moth = an insect like a butterfly; it flies to lights at night
although = "___ it was raining, we went out."
# 27
bake = to make bread or cake in an oven
find = to see a thing you lost
cement = gray powder that turns hard; people build walls with it
dentist = a doctor for your teeth
neighbor = a person who lives next to your house
toothbrush = You clean your teeth with it
prize = You get it when you win
hope = to want something good to happen
# 28
plastic = Many bottles and bags are made of it; it is bad for the sea
wet = full of water; not dry
dry = not wet
wonder = to want to know: "I ___ who she is."
# 29
pipe = an old man puts it in his mouth to smoke
mouth = You eat and speak with it
liquid = water, milk or oil: you can pour it
light bulb = the round glass thing in a lamp that shines
glass = Windows are made of it; you can see through it
solid = ice, wood or stone: it is hard and keeps its shape
# 30
suit = a jacket and pants a man wears to work with a tie
skirt = A girl wears it from her middle to her knees
beard = the hair on a man's chin
arm = the part of your body between your shoulder and hand
kind = nice to people and animals
bottom = the lowest part; not the top
# 31
doctor = a person who helps sick people get better
sick = not well; you need a doctor
well = not sick
tongue = the soft pink thing in your mouth; you taste with it
cold = You sneeze and cough when you have this
climb = to go up a tree or a mountain
kite = a toy that flies in the wind on a string
neighbor = a person who lives next to your house
# 32
headache = when the top part of your body has a pain
toothache = a pain in your mouth; go to the dentist
weak = not strong
awful = very, very bad
himself = "The little boy can dress ___."
away = "The bird flew ___." (not here now)
stuck = cannot move: "Gum is ___ to my shoe!"
# 33
medicine = You take it when you are sick to get better
poison = If you eat or drink this, you may die
strawberry = a small, sweet, red fruit with tiny seeds outside
taste = what your tongue tells you: "This soup ___s good!"
angry = You feel this way when someone breaks your toy
superhero = Spider-Man or Superman
pretend = to act as if something is true: "Let's ___ to be cats!"
# 34
fever = Your body is too hot when you are sick: 39 degrees
single = not married
married = having a husband or a wife
rich = having a lot of money
poor = having very little money
wish = You make this before you blow out birthday candles
would like = a polite way to say "want": "I ___ some tea."
# 35
back seat = the place behind the driver in a car
shouldn't = "You ___ eat so much candy. It's bad for you."
park = to stop your car and leave it in a place
care = to think something is important: "I ___ about you."
job = the work a person does for money
truth = not a lie: "Tell me the ___!"
clinic = a small place where you see a doctor
boss = the person you work for
bored = "I have nothing to do. I'm ___."
# 36
machine = a robot, a washer or a computer
silence = no noise at all
Tibet = a very high place in Asia with big mountains
breathe = to take air in and out of your body
name = to choose what to call a baby or a pet
mountain = very high land; people climb it
language = English, Chinese or Japanese
# 37
yourself = "Did you do it by ___, or did someone help you?"
gravy = a hot brown sauce for meat and potatoes
pour = to make water go from a bottle into a cup
parents = your mom and dad
husband = the man a woman is married to
son = a boy child of a mom and dad
daughter = a girl child of a mom and dad
nephew = your brother's or sister's son
niece = your brother's or sister's daughter
cousin = the child of your aunt or uncle
# 38
push = to move something away from you; not pull
hold = to have something in your hand
hurt = to feel pain in your body: "My foot ___s."
nervous = You feel this way before a big test
wedding = the day when two people get married
bench = a long seat in a park
sofa = a long, soft seat in the living room
act = to play a person in a movie or a play
# 39
haircut = You get this when your hair is too long
barber shop = a place where men get their hair cut
next = the one after this one
shave = A man does this to take the hair off his face
bark = the noise a dog makes: "Woof! Woof!"
teenager = a person from 13 to 19 years old
argument = when two people talk angrily and don't agree
# 40
special = not like all the others
wonderful = very, very good
gown = a long, beautiful dress for a party
popular = Many people like it
each other = "Tom helps Amy, and Amy helps Tom. They help ___."
corner = where two walls or two streets meet
melt = Ice does this when it gets hot
lava = hot, red, melted rock from inside a mountain
volcano = a mountain that fire and hot rock can come out of
# 41
fight = to hit and kick each other
break up = to stop being boyfriend and girlfriend
mirror = You see your own face in it
certain = very sure: "I'm ___ that he is right."
for example = "I like sports, ___, tennis and soccer."
daily = happening every day
belt = You wear it around your middle to hold up your pants
sweater = a warm top made of wool
# 42
baby carriage = a small bed on wheels; a mom pushes it outside
field = open land where farmers grow food
smoke = to use a cigarette: "Don't ___ here! It's bad for you."
bite = to cut something with your teeth
information = facts about something: "You can find ___ on the Internet."
particular = this one and not any other: "Do you want a ___ color?"
necklace = a pretty thing a woman wears around her neck
purse = A woman carries her money and phone in it
# 43
before = "Monday comes ___ Tuesday."
yesterday = the day before today
find = to see a thing you lost
clearly = in a way that is easy to hear or see: "Speak ___, please."
container = a box, a jar or a bottle: something to put things in
kettle = You boil water in it to make tea
silver = gray, shiny metal; second place gets a medal of this
gold = yellow, shiny metal; first place gets a medal of this
# 44
thief = a person who takes other people's things
prison = the place where bad people are locked up
country = a place with farms, far from the city
garden = a place at home where you grow flowers
similar = almost the same
pattern = dots, lines or flowers again and again on cloth
guess = to give an answer when you don't really know
gift = something you give a friend on a birthday
# 45
diary = a book where you write about your day
frighten away = to make a bird or an animal so scared that it leaves
totally = 100%: "I ___ agree with you!"
destroy = to break something so badly that no one can fix it
cotton = T-shirts are made of this soft white plant
wool = the hair of sheep; sweaters are made of it
special = not like all the others
trouble = a problem: "He's in big ___ now!"
# 46
church = People go there on Sunday to pray
grocery store = a shop that sells food and things for the home
period = a length of time in history
explain = to tell someone what something means or how it works
belief = something you think is true, like in a religion
culture = the food, art and way of life of a group of people
common = shared by two people: "We both like cats. We have that in ___."
traditional = done the same old way for many, many years
# 47
ago = "I saw him two days ___."
ring = You wear it on your finger
entirely = 100%: "This is ___ my mistake."
hotel = You sleep there and pay when you travel
heat = It comes from fire or the sun; not cold
meaning = You look for this in a dictionary when a word is new
wallet = A man keeps his money and cards in it
# 48
village = a very small town in the country
store room = a place in the house for things you don't use now
bakery = a shop where you buy bread and cakes
butcher = a person who cuts and sells meat
weight = how heavy something is: 50 kilograms
death = the end of life
slippers = soft, easy shoes you wear at home
sneakers = shoes for running and sports
population = how many people live in a place
# 49
scientist = a person who studies nature and does tests in a lab
clever = good at learning; smart
missing = lost: "My cat is ___! I can't find her."
refuse = to say no
insist = to say again and again that you must do it
office = a room where people work at desks
taxi = a yellow car; you pay the driver to take you somewhere
# 50
join = to become a member of a club or a team
reason = It tells why: "What's the ___ you are late?"
therefore = so: "It rained; ___, we stayed home."
corner = where two walls or two streets meet
violin = You hold it under your chin to play music
neighborhood = the streets and houses around your home
radio = You listen to news and music on it; it has no pictures
program = a TV show is one
# 51
again = one more time
date = May 3 or October 10
dentist = a doctor for your teeth
ancient = very, very old, like things from Egypt long ago
firm = not changing your mind: "Dad gave a ___ 'No!'"
result = what happens at the end, because of something
mall = a big building with many shops inside
neighbor = a person who lives next to your house
# 52
stationery store = a shop where you buy pens, erasers and paper
worry = to think something bad may happen: "Don't ___!"
offer = to ask if someone wants something: "I ___ed her my seat."
modern = new; not from the past
parents = your mom and dad
model = a good example that others can copy
# 53
cupcake = a very small cake for one person
understand = to know what something means
artist = a person who paints or draws for a job
invent = to make something new that no one made before
inventor = Edison was one; he made many new things
leather = Shoes, belts and bags are made of this cow skin
# 54
aircraft = a machine that flies, like a plane or a helicopter
ocean = a very big sea, like the Pacific
famous = known by many, many people
son = a boy child of a mom and dad
daughter = a girl child of a mom and dad
bathrobe = a long, soft coat you wear after a bath
# 55
match = a small wooden stick that makes fire
afraid = a polite word before bad news: "I'm ___ we have no more cake."
hit = to touch something hard with your hand or a bat
human = a man, woman or child; not an animal
describe = to say what someone or something looks like
necessary = "You must have it." You can't do without it
kind = "What ___ of music do you like?"
# 56
drug store = a shop that sells medicine
murder = the crime of killing someone
prefer = to like one thing more than another
avoid = to stay away from something bad
jog = to run slowly for exercise
baby-sit = to look after small children when their parents are out
elevator = You stand in this box and it takes you up or down
# 57
restaurant = a place where you pay to eat a meal
soup = hot food like water with things in it; you use a spoon
steak = a big, thick piece of beef
course = one part of a big meal: first soup, then fish...
yum = You say this when the food is so good!
treat = to pay for a friend's food: "Let me ___ you to dinner!"
# 58
fever = Your body is too hot when you are sick: 39 degrees
cold = You sneeze and cough when you have this
the measles = a sickness with a fever and small red spots all over your skin
the flu = like a very bad cold; many people get it in winter
parrot = a colorful bird that can say words
quite = very, but not very, very: "It's ___ cold today."
volleyball = You hit a big white ball over a high net with your hands
international = between many countries
# 59
arrive = to get to a place
stay = to be in one place and not leave
wait = to stay in one place until someone or something comes
travel = to go from place to place: "I ___ to school by bus."
flute = You blow into this long, thin, silver thing to make music
water-pistol = a toy gun; it makes your friends wet
# 60
pay = to give money for something you buy
fill = to put water in a glass until there is no more room
bright = with a lot of light
even = "It's so easy that ___ a baby can do it!"
sailor = a man who works on a ship
several = more than two, but not many
complete = whole; with no part missing
tennis = You hit a small yellow ball over a net with a racket
person = a man, a woman or a child
# 61
bunch = a group of things held together: "a ___ of flowers"
flower = a rose is one; it is pretty and smells good
carry = to hold something and take it with you
return = to come back or go back to a place
smile = to make a happy face
same = not different
better = "good, ___, best"
rather = a word like "quite": "It's ___ hot today."
# 62
cart = a wooden thing with wheels that a horse pulls
follow = to walk behind someone and go where they go
remain = to stay in the same place and not leave
copy = to write the same words again from a book
exercise = questions in a book that help you practice
suggest = to give someone an idea: "I ___ that we take a taxi."
# 63
town = a place with houses and shops, smaller than a city
notice = to see something and think about it: "Did you ___ her new hat?"
cry = to shout: "'Help!' he ___ed loudly."
donkey = an animal like a small horse with long ears
across = from one side to the other side: "Walk ___ the street."
road = Cars and buses drive on it
middle = the center; not the start or the end
traffic = all the cars and buses on the street
# 64
photograph = You take it with a camera
knock = to hit a door with your hand so someone will open it
touch = to put your hand on something
fence = a wall of wood or metal around a yard
active = always busy and doing things; not lazy
activity = something you do for fun, like singing or camping
# 65
still = "He is ___ sleeping. He hasn't woken up."
farmer = a person who grows food and keeps cows
must = to have to: "You ___ stop at a red light."
push = to move something away from you; not pull
pull = to move something toward you; not push
move = to go from one place to another
laugh = "Ha ha ha!" You do this when something is funny
museum = a building where you see old things and art
# 66
goal = You get this when you kick the soccer ball into the net
month = There are twelve of these in a year
play = a story that actors act out on a stage
important = "This test is very ___! You must study hard."
alone = with no one else
outgoing = liking to meet and talk to new people
shy = afraid to talk to people you don't know
# 67
shout = to speak in a very loud voice
carrot = a long orange vegetable that rabbits like
call = to say someone's name loudly so they come
idea = something you think of: "I have a good ___!"
end = to stop; to be over
drama = a story that actors act out on a stage
western = from Europe or America, not from Asia
# 68
conversation = a talk between two or more people
rude = not polite
problem = something bad that you need to fix
suggestion = an idea you give to someone: "May I make a ___?"
put off = to do something later, not now
fail = to get a bad grade on a test; not pass
exam = questions you answer to show what you know at school
although = "___ it was raining, we went out."
# 69
soon = in a short time: "See you ___!"
casual = T-shirts and jeans are this kind of clothes
science = the class where you study plants, animals and space
cartoon = a funny show with drawings that move
novel = a long book that tells a story
classical = the kind of music by Mozart and Beethoven
golf = You hit a tiny white ball into a hole in the grass
million = 1,000,000
# 70
movie theater = the place where you watch a film on a big screen
rare = You almost never see it
borrow = to take something and give it back later
recent = from not long ago
internet = You go on this with a computer to find things and watch videos
interest = something you like to do or learn about
# 71
unlucky = Bad things always happen to this kind of person
bread-knife = You cut toast from a loaf with it
iodine = brown liquid you put on a cut to keep it clean
hurt = to feel pain in your body: "My foot ___s."
around = on all sides of: "We sat ___ the fire."
mind = to feel something is not OK: "Do you ___ if I open the window?"
# 72
shut = to close
strange = not normal; hard to understand
noise = a loud, bad sound
light = a lamp: "It's dark in here. Turn on the ___, please."
made of = "The table is ___ wood."
prince = the son of a king
# 73
hear = You do this with your ears
about = "This is a book ___ dogs."
downstairs = on a lower floor of the house
kitchen = the room where you make food
afraid = feeling fear: "She is ___ of snakes."
voice = It comes out of your mouth when you speak or sing
roll over = to turn your body from one side to the other in bed
# 74
during = "Don't talk ___ the movie!"
Europe = France, Italy and Germany are in this part of the world
war = when countries fight with guns and bombs
own = to have something that is yours
marry = to become husband and wife
in a flash = very, very fast: "He was gone ___!"
fur = the soft hair on a cat or a bear
# 75
early = not late; before the time
untidy = messy; with things all over the place
as well = too: "I like tea, and coffee ___."
correct = with no mistakes
difficult = not easy
expect = to think something will happen: "I ___ him to come at six."
hole = an empty space in the ground or in a sock
# 76
pocket money = a little cash your parents give you every week
uniform = the same clothes that all students in a school wear
aunt = your mother's or father's sister, or your uncle's wife
boss = the person you work for
feed = to give food to an animal or a baby
bark = the noise a dog makes: "Woof! Woof!"
# 77
note = a small piece of paper with a few words on it
message = words you send to someone by phone
garbage can = You throw old, dirty things into it
pass along = to give something to the next person, and the next
straight = like a line, with no turns
curly = hair that goes round and round, not in a line
# 78
midnight = twelve o'clock when it is dark
recess = the time between classes when students play
married = having a husband or a wife
single = not married
close = good friends who tell each other everything are this
experience = what you learn from things you did before
# 79
the other day = not long ago: "I saw him ___, maybe on Monday."
string = something long and thin; a kite has one so it won't fly away
windy = good weather for flying a kite
sight = what your eyes can do or can reach: "The ship went out of ___."
reporter = a person who asks questions and tells the news on TV
president = the leader of a country, like the U.S. or Taiwan
# 80
desert = a hot, dry place with a lot of sand
cover = to put something over a thing: "___ the baby with a blanket."
include = to have something as a part: "Does the price ___ breakfast?"
mistaken = wrong about something: "I thought she was Amy, but I was ___."
plant = A tree, a flower or grass is one
survive = to not die in a very dangerous time
# 81
heavily = a lot, with great power: "It was raining ___."
indoors = in the house, not in the open air
puppet = a doll that moves when you pull its strings
sheet = one flat piece: "a ___ of paper"
large = very big: a "___" drink is bigger than a medium one
cork = It closes the top of a wine bottle
busily = with a lot of things to do: "They are working ___."
paint = to put color on paper or a wall with a brush
carefully = slowly and safely: "Drive ___!"
# 82
cement = gray powder that turns hard; people build walls with it
metal = gold, silver or iron
angrily = in a mad way: "'Go away!' he shouted ___."
thirstily = He drank the water in this way after running
hungrily = She ate three bowls of rice in this way
funnily = in a way that makes people laugh
# 83
raffle ticket = a paper with a number on it; it may win you a prize
draw = to take one paper out of a box without looking
another = one more: "I'm still hungry. Can I have ___ cookie?"
lucky = Good things happen to you by chance
# 84
nail = a thin, sharp piece of metal you hit into wood
hammer = a tool for hitting nails
amount = how much there is of something
degree = We use it to say how hot it is: "one ___, two ___s"
blanket = a warm, thick cloth on your bed
instead = "No tea? I'll have milk ___."
enough = as much as you need: "Stop! That's ___!"
# 85
ill = not well; you need a doctor
the mumps = a sickness that makes your neck and face big and round
yet = "Are you ready?" "No, not ___."
get well soon = You write this on a card for a sick friend
nervous = You feel this way before a big test
embarrassed = Your face is red because you did something silly
# 86
just = a very short time ago: "The bus has ___ left."
already = before now: "I have ___ finished my homework."
scared = feeling fear: "Don't be ___. The dog won't bite."
bathtub = You sit in it and wash with warm water
broken = not working: "I can't use my ___ phone."
flashlight = You hold it to see in the dark
# 87
hooky = "play ___" means to not go to school when you should
film = You watch it on a very big screen
glad = happy
investigate = to look for the truth about a crime, like the police
discover = to be the first to find something new
divide = to cut or break one thing into parts
create = to make something new
# 88
carpet = a thick, soft cloth that covers the floor
sweep = to clean the floor with a broom
secretary = a person who answers phones and writes letters for a boss
combine = to put two or more things together into one
sort = to put things in groups by color or size
assistant = a person who helps you in a shop or helps a boss
# 89
unusual = not what you see every day; not normal
Russia = the biggest country in the world; Moscow is there
try on = to put on clothes in a shop to see if they are OK
Russian = a person from Moscow is this
Mexico = a country next to the U.S.; tacos come from there
suit = "Red looks great on you. It ___s you."
each other = "Tom helps Amy, and Amy helps Tom. They help ___."
# 90
Africa = Egypt and many lions are in this part of the world
Asia = Taiwan, Japan and India are in this part of the world
South America = Brazil is in this part of the world
North America = Canada and the U.S. are in this part of the world
on strike = The workers stop working because they want more money
deliver = to take letters or food to someone's home
business = buying and selling things to make money
# 91
outside = not in the house: "Let's go ___ and play in the yard!"
library = a quiet place where you borrow books
climb = to go up a tree or a mountain
since = "I have lived here ___ 2015."
primary = main; the most important
cause = to make something happen: "Too much candy can ___ bad teeth."
appear = to come where people can see you: "A rainbow ___ed in the sky."
crime = a very bad thing, like stealing or killing
# 92
market = a place, often outside, where people sell fruit and fish
strict = A teacher with many rules who gets angry when you break them is this
while = at the same time as: "He read a book ___ I was cooking."
education = what you get when you go to school for many years
agree = to think the same as another person; to say yes
# 93
police chief = the boss of all the officers in a town
happen = "What will ___ next in the story?"
robbery = the crime of taking money from a bank or a shop
mistake = something you do wrong, like a wrong answer
scientist = a person who studies nature and does tests in a lab
ocean = a very big sea, like the Pacific
# 94
last = to go on for some time: "The movie will ___ two hours."
traffic-jam = too many cars on the road, and no one can move
concert = You go there to hear a band or a singer play
take place = to happen: "The party will ___ on Sunday."
accident = something bad that happens by chance, like a car crash
race = The person who runs the fastest wins this
# 95
muddy = covered with wet, brown, dirty ground
polish = to rub your shoes until they shine
slippery = Ice and wet floors are this; you may fall down
whoops = You say this when you drop something
ouch = You say this when something hurts you
what's up = a question you ask when a friend looks strange or sad
dangerous = not safe
# 96
basin = You put water in it to wash your face
pump up = to fill a ball or a wheel with air
direct = to tell cars or people where to go
especially = more than all others: "I like fruit, ___ mangoes."
subway = a train that runs under a city
solve = to find the answer to a problem
system = many parts that work together: "a computer ___"
lane = one part of a wide road, between two white lines
# 97
light = to make a candle start to burn
claim = to say something is true: "He ___ed that he saw a UFO."
future = the time that has not come yet
focus on = to look at or think about only one thing
ordinary = normal; not special
work out = to find the answer to a problem
# 98
true = not false; it really happened
in advance = before the time comes: "Buy your tickets three days ___."
possible = "It may happen. It can be done."
sore = "My legs are ___ after all that running."
clap = to hit your two hands together after a good show
mechanic = a person whose job is to fix cars
# 99
trick = something you do to fool a friend for fun
brick = a hard red block for building houses
ground = You stand on it when you are outside
moment = a very short time: "Wait a ___, please."
salesperson = someone who works in a shop and helps you buy things
ski = to go down a snowy mountain on two long boards
skate = to move on ice in special shoes
act = to play a person in a movie or a play
# 100
file = You save your work in one of these on a computer
lock = You need a key to open it
stove = You put a pot on it to cook food
tool = A hammer is one; it helps you fix or make things
operate = to make a machine work
customer = a person who buys things in a shop
interview = a meeting with questions before you get a job
apply = to write and ask for a job or a school place
# 101
lazy = not liking to work or move
waste = to use too much of something for no good reason
price = how much money something costs
owner = the person that something belongs to
support = to help someone and be on their side
contain = to have something inside: "These boxes ___ old toys."
receive = to get something that someone sent or gave you
discount = You pay less money when you get this: "20% off!"
# 102
blow up = to put air into a balloon
topic = what a talk or a report is about
limit = the most you can have or do: "The speed ___ is 50."
wedding = the day when two people get married
congratulations = "You won! ___!"
fee = the money you pay to join a class or see a doctor
# 103
all the way = from the start to the end: "We sang ___ home."
order = which one is first, second and third: "in the right ___"
look forward to = to be happy about something that will come: "I ___ seeing you!"
separate = to keep things away from each other; not together
garage = You keep your car in it at home
iron = to make clothes flat with something hot
celebrate = to have a party because it is a happy day
entire = all of something: "He ate the ___ pizza!"
# 104
ladder = You climb up it to reach a high place
college = the school you go to after high school
save = to keep your money and not spend it
clear = "The sky is ___ today. There are no clouds."
pack = to put your things in a bag before a trip
suitcase = a big box with a handle; you put clothes in it for a trip
# 105
spend = "We ___ our summer at the beach every year."
picnic = a meal you eat outside on the grass
start = to turn a key so the car's engine runs: "The car won't ___!"
wonder = to want to know: "I ___ who she is."
sign = to write your name on a paper
trip = You go on this: "a ___ to Japan"
fire = to tell a worker: "You can't work here any more!"
salary = the money you get every month for your work
# 106
crazy about = "I love soccer so much! I'm ___ it!"
bear = a big, heavy animal that likes honey
popular = Many people like it
fasten = to close a belt or a button: "___ your seat belts!"
hunt = to look for wild animals and kill them for food
as soon as = right at the time when: "Call me ___ you get home. Don't wait!"
search = to look everywhere for something
rope = a very strong, thick string for tying or climbing
# 107
front door = You go into a house here, not at the back
robot = a machine that can move and work like a person
pass = to do well enough on a test; not fail
rule = something that tells you what you can and can't do
advice = what a friend tells you to help you: "Let me give you some ___."
fortune = A person looks at your hand and tells you this about your life
# 108
believe = to think something is true
zone = a part of a town with its own rules: "a no-parking ___"
ahead = in front of you: "The road ___ is closed. Turn back!"
behind = at the back of
lawyer = a person who knows the law and helps you in court
polite = Someone who says "please" and "thank you" is this
# 109
rain coat = You wear this so you don't get wet outside
sorry = feeling bad about what you did
soaking wet = "It rained so hard! All my clothes are ___!"
catch = to get a sickness: "Put on your coat, or you'll ___ a cold."
middle = the center; not the start or the end
center = the point that is the same distance from all sides
judge = to say if someone is good or bad: "Don't ___ people by their clothes."
damage = to break or hurt something: "The typhoon will ___ many houses."
# 110
paint = to put color on paper or a wall with a brush
pick = to take a flower or a fruit from a plant
move = to go and live in a new house
weigh = to find out how heavy something is
steal = to take something that isn't yours
insect = a small animal with six legs, like an ant
bone = a hard white part in your body; dogs love to chew one
land = the dry part of the world; not the sea
# 111
fireman = He drives a red truck and saves people from burning houses
reach = to get your hand to something: "It's too high. I can't ___ it."
just in time = nearly too late, but not late
spread = to go to more and more places or people: "Colds ___ fast."
seed = You put it in the ground and a plant grows from it
area = one part of a place: "There are no shops in this ___."
common = You see it everywhere; not rare
climate = the weather a place has year after year
# 112
quarter = fifteen minutes
death = the end of life
marriage = the life of a husband and wife together
shot = the sound or act of firing a gun
present = here in class today; not absent
immediately = now, without waiting
# 113
errand = a short trip to do a small job, like mailing a letter
anyway = "It's raining, but I'm going out ___."
cream = soft white food from milk; you see it on cakes
storm = very bad weather with strong wind and rain
airport = You go there to get on a plane
injure = to hurt a part of your body in an accident
# 114
blow out = to stop a small fire with air from your mouth
principal = the boss of all the teachers at a school
van = bigger than a car, smaller than a truck; it can carry many things
hospital = the place where doctors and nurses work
cough = to push air out of your throat with a loud noise when you are sick
sore throat = "I have a ___. It hurts when I eat or talk."
# 115
learn = to get to know something new, like how to swim
in front of = not behind
street light = It is tall and shines on the road at night
hurt = to feel pain in your body: "I fell and ___ my knee."
seem = to look or feel like: "You ___ tired. Are you OK?"
invite = to ask someone to come to your party
# 116
prepare = to get things ready
furniture = tables, chairs, beds and sofas
basement = the room under a house
dessert = cake or ice cream you eat after dinner
guest = a person who visits your house
mile = about 1.6 kilometers
poor = "The ___ little dog has no home. I feel sad for it."
magazine = a thin book with photos and stories; a new one comes every month
# 117
electricity = the power that makes lights, TVs and computers work
change = to take the old one out and put a new one in
light bulb = the round glass thing in a lamp that shines
switch = You press it on the wall to turn the lights on or off
electric shock = You get this if you touch the inside of a plug: "Zap!"
relative = someone in your family, like an aunt or a cousin
# 118
dead = not alive
century = one hundred years
produce = to make or grow something to sell
material = what things are made of, like wood, cloth or metal
ability = what you can do well: "She has great musical ___."
truth = not a lie: "Tell me the ___!"
whether = "I don't know ___ he will come or not."
form = a paper where you write your name, age and address
# 119
semester = half of a school year
report card = It shows your parents all your grades from school
mine = "That's not your pen. It's ___!"
belong = "These books ___ to me. They are my books."
formal = A suit and tie are this kind of clothes
poor = "The ___ little dog has no home. I feel sad for it."
practice = to do something many times to get better at it
model = a tall, beautiful person who shows new clothes
# 120
information = facts about something: "You can find ___ on the Internet."
factory = a big building where many machines make things
whole = all of something: "He ate the ___ pizza!"
express = to show what you feel or think in words
surprise = something nice that you didn't know was coming
comfortable = A soft bed or an old pair of shoes feels like this
product = something a company makes and sells
wax = Candles are made of it; it also makes cars shine
` }
  ],
  gaps: `
good = You got every answer right. That's very ___ work!
bad = This old milk smells ___. Don't drink it!
great = We won every game this year! We had a ___ team.
thank you = Your friend gives you a gift. You say, "___!"
you = "How old are ___, Tom?" "I'm ten."
mood = She smiled all day. She was in a good ___.
happy = He got a new bike, so he smiled. He was very ___.
sad = Her fish died, so she cried. She was ___.
meet = "Let's ___ in front of the school at three o'clock."
hello = When I answer the phone, I say "___?"
goodbye = She waved her hand and said "___" when the bus left.
first name = In "Amy Smith", "Amy" is the ___.
last name = In "Amy Smith", "Smith" is the ___.
full name = Write your ___ here, not just "Amy". "Amy Smith" is right.
spell = "How do you ___ 'cat'?" "C, A, T."
book = I read a good ___ with 100 pages.
pencil = My ___ is too short to write with. I can't make it sharp again.
eraser = I wrote the wrong word. Can I use your ___ to rub it out?
ruler = Use a ___ to draw a straight line that is 10 cm long.
please = Say the magic word: "Can I have some water, ___?"
stand up = We ___ from our chairs when the teacher comes in.
sit down = "Here is a chair for you. Please ___."
bring = "Come to my house, and ___ your new toy with you."
school = Children go to ___ to learn, from Monday to Friday.
pen = I write in blue with this ___. You can't rub it out.
pencil case = I keep my pens and my ruler in my ___.
schoolbag = I put my books in my ___ and carry it to class on my back.
bus = Many people ride this big yellow ___ to school together.
take out = "___ your books from your bags and turn to page ten."
pick up = "Your pen fell on the floor. ___ your pen, please."
put down = "That box is heavy. ___ the box on the floor and rest."
father = My mother and my ___ got married twelve years ago.
mother = My father and my ___ got married twelve years ago.
sister = I have one ___. She is a girl, and we have the same parents.
brother = I have one ___. He is a boy, and we have the same parents.
grandfather = My father's father is my ___.
grandmother = My mother's mother is my ___.
tall = He is so ___ that his head almost hits the top of the door.
short = She is too ___ to get the book on the high shelf.
little = The ant is so ___ that I can hardly see it.
little | not much = We are thirsty, but there is only a ___ water left.
house = Six people live in our ___. It has a red door and a garden.
ball = Kick the ___ to me, and I will kick it back.
doll = My sister puts a little dress on her ___ and plays with it.
robot = This ___ is a machine that can walk and talk like a person.
squirt gun = It's hot! He got me all wet with water from his ___.
cool | a little = It was hot at noon, but the evening air is nice and ___.
pretty = The princess is so ___ that every prince wants to marry her.
favorite = I like blue more than any other color. It's my ___ color.
toy = The baby has a new ___ to play with. It's a small red car.
move = Don't ___! Stand still, there is a bee on your nose!
move | to go and live = We will ___ to a new house in a new town next month.
one = I have only ___ nose on my face.
two = A bike has ___ wheels.
three = A triangle has ___ sides.
four = A cat has ___ legs.
five = I have ___ fingers on my left hand.
six = An insect has ___ legs.
seven = There are ___ days in a week.
eight = A spider has ___ legs.
nine = Ten take away one is ___.
ten = I have ___ toes on my two feet.
who = "___ is that girl?" "She's my sister."
what = "___ is that?" "It's a robot."
can | a metal thing = He drank the soda and put the empty ___ in the trash.
count = The little boy can ___ from one to one hundred.
lucky = I found ten dollars today. How ___ I am!
number = "What's your phone ___?" "It's 555-0102."
mommy = The little girl ran to her mother and said, "I love you, ___!"
daddy = The little boy ran to his father and said, "Carry me, ___!"
time = "What ___ is it?" "It's four o'clock."
late = School starts at eight. He came at nine, so he was ___.
get up = I wake up at six, but I stay in bed and ___ at seven.
go to bed = It's nine at night. Turn off the light and ___.
no = "Are you a dog?" "___, I'm not. I'm a cat!"
dinner = We eat ___ together in the evening, at seven o'clock.
hat = She wears a big ___ on her head to keep off the sun.
hit = The baseball player ___ the ball with his bat, and it flew far.
wolf = The big, bad ___ is a gray animal that looks like a wild dog.
sunny = The sky is blue and bright. It's a ___ day.
cloudy = I can't see the sun. The sky is gray and ___ today.
rainy = Take your umbrella. It's a wet, ___ day.
go hiking = We wear strong shoes when we ___ in the mountains.
weather = "How's the ___ today?" "It's sunny and hot."
umbrella = It's raining. Open your ___ and hold it over your head.
raincoat = He wears a yellow ___ over his clothes when it rains.
rain boots = She wears ___ on her feet and jumps in the water on the road.
pear = This ___ is a sweet green fruit. It's fat at the bottom and thin on top.
cookie = Grandma took a sweet, round, flat ___ out of the oven for me.
apple = Snow White ate a red ___ from the bad queen.
egg = The hen sat on her ___ until a chick came out.
ice cream cone = It's hot, and my ___ is dripping on my hand. I must lick it fast!
orange = We cut the round ___ and make juice from it.
orange | You get = Mix red and yellow paint, and you get ___.
jam = I put strawberry ___ on my bread. It's red and sweet.
ant = The tiny black ___ carried a bit of sugar to its hole in the ground.
English = "Hello" is an ___ word. "Bonjour" is a French word.
teacher = Our ___ writes on the board and helps us learn.
Oh, dear! = You drop your ice cream on the floor. You say, "___"
it = "Where is the cat?" "___ is under the table."
wet = I had no umbrella in the rain, so my hair is all ___.
sun = The ___ comes up in the east every morning.
see = I ___ a plane in the sky with my own two eyes.
hear = I ___ with my ears.
smell = I can ___ the flowers with my nose.
taste = I ___ the soup with my tongue to see if it needs salt.
dog = The ___ says "woof" and runs after the ball.
cat = The ___ says "meow" and likes to chase mice.
bird = The ___ sat in a tree, opened its wings and flew away.
fish = A ___ lives in water and can't walk.
elephant = An ___ is a huge gray animal with a very long nose.
pet = I have a ___ at home. It's a small white rabbit.
shop = We went to the toy ___ to buy a robot.
mop = Wet the ___ and clean the floor with it.
hot = Don't touch the soup yet. It's too ___!
red = You must stop when the traffic light is ___.
yellow = A banana is ___ outside and white inside.
pink = Mix red and white paint, and you get ___.
green = You can go when the traffic light is ___.
purple = Mix red and blue paint, and you get ___.
blue = On a sunny day, the sky is ___.
color = "What ___ is the sky?" "It's blue."
sorry = "I'm ___ I broke your cup. I will buy you a new one."
picture = She drew a ___ of her family and put it on the wall.
big = The elephant is too ___ to get into my car.
small = These shoes are too ___. My feet don't go in.
long = A snake has a ___ body and no legs.
animal = A lion is a wild ___.
fly = Birds use their wings to ___ in the sky.
swim = Fish ___ in the water.
jump = A frog can ___ very far with its strong back legs.
fat = A pig is ___. It eats all day, and its belly is big and round.
empty = There is nothing in the box. It's ___.
full = I can't put one more book in this bag. It's ___.
full | with no more room inside; not = I ate three plates of rice. I can't eat any more. I'm ___!
Here you are. = "Can I have a pen?" "Sure. ___"
duck = The ___ says "quack" and swims in the pond.
glass = She drank a ___ of milk.
glass | Windows are = Don't kick the ball near the window. The ___ will break!
kite = It's windy. Hold the string and fly your ___ high in the sky.
moon = The ___ is round and bright in the sky tonight.
money = You need ___ to buy things in a store.
swing = I sit on the ___ and go back and forth, high into the air.
swing | to move = The ball is coming! ___ your bat and hit it!
see-saw = We sit at the two ends of the ___. I go up, and you go down.
slide = Climb up the steps, sit, and go down the ___ very fast.
jungle gym = The kids climb on the metal bars of the ___ in the playground.
this = "What is ___, here in my hand?" "It's a coin."
that = "Look at ___ over there, up in the sky! Is it a plane?"
sit = There is no chair for me, so I can't ___.
kick = You ___ the ball with your foot in a soccer game.
break time = The bell rang. It's ___, so we can go out and play for ten minutes.
Sunday = The day between Saturday and Monday is ___.
Monday = The day after Sunday is ___.
Tuesday = The day after Monday is ___.
Wednesday = The day between Tuesday and Thursday is ___.
Thursday = The day before Friday is ___.
Friday = The day after Thursday is ___.
Saturday = The day before Sunday is ___.
today = Yesterday was Monday, so ___ is Tuesday.
week = There are seven days in a ___.
Lunar New Year = At ___, children in Taiwan get red envelopes with money.
Moon Festival = At the ___, we eat moon cakes and look up at the sky.
Children's Day = In Taiwan, April 4 is ___. It's a day for kids!
Christmas = ___ is on December 25. People put gifts under a tree.
holiday = There is no school tomorrow. It's a ___.
know = "What's her name?" "I don't ___. I never met her."
moon cake = We eat a round, sweet ___ at the Moon Festival.
barbecue = Dad cooks the meat over the fire outside. We are having a ___!
monkey = The ___ has a long tail, climbs trees and loves bananas.
after school = Class ends at four. We play ball ___, at half past four.
class = There are twenty students in my English ___.
go = The light is green. You can ___ now.
help = "This box is too heavy for me. Can you ___ me carry it?"
play = The children ___ with their toys.
play | a story = The actors stood on the stage. We watched the ___ for two hours.
piano = She plays music on the black and white keys of the ___.
watch = We ___ TV after dinner.
bread = I cut some ___ to make a sandwich.
milk = We get this white ___ from a cow and drink it.
cereal = In the morning, I pour milk on my ___ and eat it with a spoon.
pancake = Dad made a flat, round ___ in the pan, and I put honey on it.
juice = She pressed five oranges to make a glass of ___.
congee = When I'm sick, Grandma cooks rice in lots of water to make ___.
breakfast = I eat ___ at seven in the morning, before school.
boy = Tom is a ___. He is my mother's son.
girl = Amy is a ___. She is my mother's daughter.
man = A boy grows up and becomes a ___.
woman = A girl grows up and becomes a ___.
twins = Ann and Amy were born on the same day and look the same. They are ___.
cap = He wears a baseball ___ on his head.
thin = He doesn't eat much, so he is tall and ___.
thin | not fat; not thick = This paper is so ___ that I can see through it.
ugly = The witch in the story isn't pretty. She has a big, ___ nose.
car = Dad drives the family to the beach in his ___.
bicycle = I ride my ___ to school. It has two wheels, and I move them with my feet.
motorcycle = A ___ has two wheels like a bike, but it's heavy, fast and loud.
scooter = Mom puts on a helmet and rides her small ___ to work.
truck = A big ___ came to carry all our tables, beds and boxes.
where = "___ is my cat?" "It's under the bed."
candy = Don't eat too much ___. It's all sugar and bad for your teeth!
lollipop = I hold the stick and lick my round, sweet ___.
fries = Do you want some hot ___ with your hamburger? They are made from potatoes.
pizza = We cut the big, round ___ into eight pieces. It has cheese on top.
sandwich = He put ham and cheese between two slices of bread to make a ___.
hamburger = I'd like a ___ with meat, tomato and cheese in a round bun.
desk = I sit at my ___ to do my homework.
chair = The teacher pushed her ___ back from her desk and stood up.
handkerchief = Grandpa cleans his nose with a cloth ___ and puts it back in his pocket.
tissue paper = I blew my nose on some soft white ___ and threw it away.
fingernails = My ___ are too long. I need to cut them.
homework = The teacher gave us two pages of ___ to do at home.
good morning = It's 8 a.m. We see our teacher and say, "___!"
show = "___ me your new toy. I want to see it!"
clean = I washed my hands, so now they are ___.
clean | to take = Use this wet cloth to ___ the dirty table.
forgot = I ___ my umbrella. I left it at home!
test = We have a math ___ today with ten questions.
box = My new shoes came in a paper ___ with a lid.
student = I'm a ___ at this school. I have eight classes today.
doctor = I'm sick, so I'm going to see a ___.
nurse = The ___ helps the doctor and takes care of the sick people.
old = My grandmother is ___. She is 90.
old | not young; not = These shoes are ___. I bought them six years ago.
deep = The water is very ___. You can't stand in it.
ride = I ___ my bike to the park.
cute = What a ___ little puppy! Look at its big eyes!
policeman = The ___ ran after the thief and caught him.
policewoman = My mother is a ___. She wears a blue uniform and catches bad people.
actor = That man is a famous ___. He was in ten movies.
actress = That woman is a famous ___. She was in ten movies.
strong = He is so ___ that he can lift a car!
nice = She shared her lunch with me. That was very ___ of her.
nice | good = "Hello! It's ___ to meet you."
run = The dog is behind us! ___ as fast as you can!
fast = A plane is very ___. A bike is slow.
mean = "What does this word ___?" "Look it up in the dictionary."
driver = The bus ___ stops the bus so that we can get off.
bee = The yellow and black ___ makes honey.
lake = We row a boat on the ___. There is land all around the water.
game = Let's play a ___! Do you like chess?
hide = "Mom is coming! Quick, ___ the present under the bed!"
wide = The road is so ___ that six cars can drive side by side.
rope = They tied the boat to a tree with a thick ___.
hope = "I ___ you feel better soon."
mute = I can't hear the TV because it's on ___.
uncle = My father's brother is my ___.
aunt = My mother's sister is my ___.
son = My parents have one boy. I am their only ___.
daughter = My parents have one girl. I am their only ___.
cousin = My uncle's little boy is my ___.
name = "What's your ___?" "It's Amy."
name | to choose = We will ___ our new puppy "Lucky".
he = This is my brother. ___ is ten years old.
she = This is my sister. ___ is ten years old.
look = ___! There is a rainbow in the sky!
family = There are four people in my ___: Mom, Dad, my sister and me.
young = She is too ___ to go to school. She is only two.
weak = She was sick for a week, and now she is too ___ to stand.
friend = We like each other and play together a lot. She's my best ___.
best = He got 100, and no one did better. He is the ___ in the class.
yes = "Do you like ice cream?" "___, I do!"
eat = We ___ rice with chopsticks.
drink = I'm thirsty. I want to ___ some water.
read = I ___ a book in bed every night.
draw = I ___ a cat with my pencils.
draw | to take = Put your hand in the box and ___ one paper. That's your number.
hungry = I had no breakfast, so I'm very ___ now. Let's eat!
thirsty = I ran a lot. I'm ___ and need some water.
cold = It's snowing. Put on your coat, it's ___ outside!
cold | You sneeze = I'm sneezing and coughing. I think I have a ___.
slow = A turtle is very ___.
catch = I'll throw the ball. You ___ it with your hands.
catch | to get a sickness = Wear a coat, or you will ___ a cold.
throw = ___ the ball to me, and I'll catch it.
close | good friends = We tell each other everything. We are ___ friends.
come = "___ here, please. I want to talk to you."
door = Someone is knocking. Please open the ___.
now = "Don't wait until tomorrow. Do it ___!"
children = Mr. and Mrs. Lee have three ___: two girls and a boy.
penguin = A ___ is a black and white bird that swims but can't fly.
giraffe = The ___ eats leaves from tall trees with its long, long neck.
koala = The gray ___ sits in a tree in Australia and sleeps all day.
lion = The ___ is a big yellow cat. People call it the king of animals.
tiger = The ___ is a big orange cat with black stripes.
bear = The big brown ___ loves honey and sleeps all winter.
those = "Look at ___ birds over there!"
zoo = We saw lions, bears and monkeys at the ___.
these = "Look at ___ two shells here in my hand."
swimsuit = Put on your ___ before you get in the pool.
towel = After my bath, I dry my body with a ___.
suntan lotion = Put some ___ on your skin before you lie on the beach.
sunglasses = The sun is so bright. I need my dark ___ to cover my eyes.
behind = Look back! There is a dog ___ you!
beside = My best friend sits ___ me, on my left.
head = She has a hat on her ___.
wear = I ___ a hat on my head.
panda = The black and white ___ eats bamboo all day.
afraid = My brother is ___ of the dark, so he sleeps with a light on.
note = Mom left a ___ on the fridge: "Back at six."
note | a sign = She sang the last ___ of the song very high.
cut = Use scissors to ___ the paper.
table = Dinner is on the ___. Come and sit around it!
star = Look at the night sky! I see a very bright ___ far away.
comet = A ___ is a ball of ice in space with a long, bright tail.
meteor shower = Last night we saw many shooting stars. It was a ___!
telescope = He looks at the moon and stars through his ___.
sky = The birds are flying high in the ___.
diamond = He gave her a ring with a shiny, hard ___ in it.
diamond | a red = This playing card is not a heart. It has a red ___ on it.
tie = My father wears a shirt and a ___ around his neck to work.
socks = I put on my ___ first and then my shoes.
shoes = I put on my socks first and then my ___.
glasses = I can't read the board without my ___ on.
glasses | You drink = Fill the ___ with juice, one for each of us.
coat = It's winter. Wear your thick ___ when you go out.
smelly = He didn't wash his socks for a week. They are very ___!
belt = My pants are falling down! I need a ___ around my waist.
shirt = My father's white ___ has buttons and long sleeves. He wears a tie with it.
skirt = She wears a blouse and a short ___. I can see her knees.
dress = Cinderella wore a long blue ___ to dance with the prince.
blouse = My mother wears a pretty white ___ on top and a black skirt.
pants = He wears a shirt and long ___ that cover his legs.
shorts = It's too hot for long pants. I'm wearing ___.
baby = The ___ is only two months old. It can't walk or talk.
birthday suit = He took a bath with no clothes on. He was in his ___!
flag = The ___ of the U.S.A. has red and white stripes and fifty stars.
words = A dictionary tells you what ___ mean.
fill in = Please ___ this form. Write your name and age here.
banana = The monkey took off the yellow skin and ate the ___.
papaya = A ___ is a big fruit that is orange inside with many small black seeds.
watermelon = A ___ is a big, heavy green fruit. It's red and full of water inside.
guava = A ___ is a hard green fruit. It's white or pink inside with many tiny seeds.
grapes = We picked a bunch of small purple ___ to make wine.
fruit = Apples, bananas and pears are kinds of ___.
heavy = I can't lift this box. It's too ___.
bag = I hold the shopping ___ in my hand. It's made of cloth.
watches = This store sells clocks and ___ that you wear on your arm.
brushes = He has a pot of paint and two ___, one big and one small.
mangoes = In summer, we eat sweet yellow ___ from the south of Taiwan.
boxes = We put all our books into ten paper ___ and closed them.
bathroom = I take a shower and brush my teeth in the ___.
prince = The son of the king and queen is a ___.
princess = The daughter of the king and queen is a ___.
witch = The ___ has a black hat and flies on a broom.
monster = There is a scary green ___ with three eyes under my bed!
handsome = All the girls look at him because he is so ___.
grow up = "What do you want to be when you ___?" "A doctor!"
astronaut = The ___ went to the moon in a rocket.
artist = The ___ painted a beautiful picture.
wish = Close your eyes, make a ___, and blow out the candles.
when = "___ is your birthday?" "It's on May 5."
cash = I don't have a card. Can I pay in ___?
math = We learn to add numbers in ___ class.
chin = He has a beard on his ___.
thick = This book is very ___. It has 900 pages.
sea shell = I found a pretty ___ on the beach. I can hear the ocean in it!
crab = A ___ has ten legs and walks sideways on the beach.
sea gull = A white ___ flew over the ocean and ate a fish.
rock = He sat on a big, hard ___ by the river.
sand castle = The kids built a ___ on the beach, but the water broke it.
beach = We lie in the sand and swim in the ocean at the ___.
beautiful = What a ___ garden! I love looking at all the flowers.
sticker = The teacher put a star ___ in my book. It stays there because it has glue.
stamp = Put a ___ on the letter before you mail it.
coin = He put a one-dollar ___ in the machine. It's round and made of metal.
marble = I rolled my little glass ___ across the floor, and it hit yours.
collect = I ___ stamps. I have more than 300 of them!
train = The ___ is long and runs on tracks from city to city.
gray = Mix black and white paint, and you get ___.
eleven = Ten and one make ___.
twelve = There are ___ months in a year.
thirteen = Ten and three make ___.
fourteen = Seven and seven make ___.
fifteen = Ten and five make ___.
sixteen = Eight and eight make ___.
seventeen = Ten and seven make ___.
eighteen = Nine and nine make ___.
nineteen = Twenty take away one is ___.
twenty = I have ten fingers and ten toes. That makes ___.
triangle = A ___ has three sides.
circle = Draw a round ___ like the sun.
square = A ___ has four sides, and all four are the same.
heart = You draw a red ___ on a card to say "I love you".
heart | It goes = I ran so fast that my ___ is going "boom, boom, boom" in my chest.
hard = A rock is ___. A pillow is not.
soft = The pillow is so ___! I put my head on it and fell asleep.
sheep = A ___ says "baa", and we get wool from it.
living room = We sit on the sofa and watch TV in the ___.
kitchen = Mom is cooking on the stove in the ___.
dining room = We eat dinner at the big table in the ___.
bedroom = I sleep in my ___.
take a shower = I'm dirty. I'm going to the bathroom to ___.
cook = I can ___ eggs in a pan.
cook | a person = My uncle is a ___. He makes food in a restaurant.
home = After school, I go ___ to my family.
sleep = I ___ in my bed for nine hours every night.
boat = We go across the lake in a small ___.
wake up = I open my eyes and ___ at seven when the clock rings.
comb = My hair is a mess. I need a ___ to make it straight.
brush = I ___ my teeth two times a day.
quickly = The bus is leaving! We must run ___!
hair = She has long, black ___ on her head.
put on = It's cold outside. ___ your coat before you go.
face = You have two eyes, a nose and a mouth on your ___.
clothes = She put her shirts, pants and other ___ in the closet.
nag = "Clean your room! Clean your room!" Mothers often ___ their children.
fried chicken = I ate a hot ___ leg cooked in oil. Its skin was so good!
chicken nuggets = I'd like six small ___, please. I eat them with my fingers.
corn soup = I drank a hot bowl of yellow ___.
coke = I'd like a hamburger and a cold ___ to drink. I love the bubbles!
coffee = Dad drinks a cup of hot, black ___ to wake up in the morning.
meal = Breakfast is the first ___ of the day.
castle = The king and queen live in a big stone ___.
woods = Little Red Riding Hood met the wolf in the ___, under the trees.
tired = I worked all day. I'm so ___ that I want to go to bed now.
run away = The mice ___ when they see the cat.
save = Superman can fly fast to ___ people from a fire.
save | to keep = I put my money in a piggy bank. I want to ___ it for a bike.
food = Rice, meat and eggs are kinds of ___.
the U.S.A. = New York is a big city in ___.
Canada = ___ is the big country north of the U.S.A.
England = London is in ___.
France = Paris is in ___.
Japan = Tokyo is in ___.
Taiwan = Taipei is in ___.
world = There are more than 190 countries in the ___.
visit = We ___ my grandparents at their house every Sunday.
cowboy = The ___ rides a horse and takes care of the cows.
president = The ___ of the U.S.A. lives in the White House.
thirty = Ten, twenty, ___, forty.
forty = Twenty, thirty, ___, fifty.
fifty = Thirty, forty, ___, sixty.
sixty = There are ___ seconds in a minute.
minutes = There are sixty ___ in an hour.
every day = I brush my teeth ___, from Monday to Sunday.
good night = "I'm going to bed. ___, Mom!"
hour = There are sixty minutes in an ___.
white = Snow is ___.
black = The sky is ___ at night.
Santa Claus = ___ has a white beard and brings gifts at Christmas.
reindeer = Rudolph is a ___ with a red nose. He helps Santa.
sleigh = Santa sits in his ___ and flies over the snow.
Merry Christmas = On December 25, we say "___!" to everyone.
Christmas tree = We put lights and a star on our ___ every December.
decorate = We ___ the room with balloons and flowers for the party.
snowman = We made a ___ and gave him a carrot nose.
present = I opened my birthday ___. It was a new bike!
present | here in class = Everyone is ___ today. No one is absent.
French = "Bonjour" is a ___ word. People in Paris say it.
bill = We finished eating, so Dad asked for the ___ and paid it.
clock = The ___ on the wall says ten past three.
road = Look left and right before you walk across the ___.
mail = The mailman brings us our ___ every morning.
mail | to send = Please ___ this letter for me at the post office.
review = I read my notes again to ___ for the test.
bed = I lie down on my ___ and go to sleep.
dad = My mom and my ___ took me to the zoo.
leg = He broke his ___, so he can't walk.
ham = I like ___ and eggs for breakfast. It's meat from a pig.
mom = My dad and my ___ took me to the zoo.
fan = It's hot in here. Please turn on the ___ to move the air.
hand = I have five fingers on each ___.
pig = The fat pink ___ says "oink" and lies in the mud.
cup = She drinks her tea from a ___.
win = Our team has more points. We are going to ___!
cub = A baby lion or a baby bear is a ___.
hen = The ___ laid three eggs this morning.
job = "What's your ___?" "I'm a teacher."
vote = We couldn't choose, so we had a ___. Ten hands went up for pizza!
cube = This box has six square sides. It's a ___.
cube | a piece = Put an ice ___ in my drink to make it cold.
room = This house has a big living ___.
fork = I eat my noodles with a spoon and a ___.
cake = I blew out ten candles on my birthday ___.
tree = The bird made its nest high in a ___.
bone = The dog dug a hole and put its ___ in it.
tube = He looked through a long, round paper ___ like a telescope.
tube | the soft ring = My bike tire is flat. The ___ inside has a hole, and the air got out.
tube | the long, soft = Press the ___, and some toothpaste comes out.
here = "Where are you?" "I'm over ___!"
miss = Hurry, or you will ___ the bus!
brown = Chocolate is ___.
basket = She put bread and fruit in a ___ and went on a picnic.
tea = English people drink a hot cup of ___ at four o'clock. It's made with leaves.
hi = "___, Tom! How are you?"
dirty = He played in the mud. His shoes are so ___ that he must wash them.
sleeping = Be quiet, please. The baby is ___ in her bed.
lunch = We eat ___ at school at noon.
dish = Put the fish on a big ___ and bring it to the table.
eggcup = The boiled egg stands in a little ___ so it won't roll away.
ice cream = We need a spoon to eat this cold, sweet ___.
gift = It's Mom's birthday. I'm going to give her a ___.
funny = The story was so ___ that we couldn't stop laughing.
funny | strange = This milk smells ___. I think it's bad.
knock = Please ___ on the door before you come in.
shoe = My left ___ is too small for my foot.
mailman = The ___ puts letters in our mailbox every day.
schoolboy = Tim is seven. He's a ___ with a blue schoolbag.
schoolgirl = Ann is seven. She's a ___ with a red schoolbag.
new = My old shoes had holes. Mom bought me ___ ones.
lazy = He lies in bed all day and does no work. He's ___.
clever = The ___ girl answered all the hard questions.
P.E. = We play ball and run in ___ class.
light = This bag is not heavy. It's very ___.
light | to make = Use a match to ___ the candles on the cake.
light | a lamp = It's dark in here. Please turn on the ___.
side = You sleep on the left ___ of the bed, and I'll sleep on the right.
pull = Two horses ___ the wagon behind them.
German = People in Berlin speak ___.
American = He's from New York. He's ___.
Italian = People in Rome speak ___.
Germany = Berlin is in ___.
Italy = Rome is in ___. The country looks like a boot on the map.
Jack-in-the-box = I opened the lid, and a ___ jumped up on its spring!
language = English is the ___ that people speak in England.
place = The park is a nice ___ to play.
get = "Can you ___ me a glass of milk from the kitchen?"
country = Japan is a ___ in Asia.
country | a place = There are many farms and few people in the ___, far from the city.
city = Taipei is a big ___ with tall buildings and many people.
letter = I wrote a ___ to my friend and mailed it.
near = I walk to school in two minutes. My house is ___ it.
street = There are many shops on this ___. Be careful of the cars.
cheese = The mouse ate the yellow ___ with holes in it.
ketchup = I like to put red ___ on my fries.
beef = The meat from a cow is ___.
tomato = A ___ is round, red and juicy. We put it in salad.
locker = I put my bag in my ___ at school and lock it with a key.
Thank you. = "Here's your pen." "___" "You're welcome!"
P.E. teacher = Our ___ told us to run around the playground.
floor = Oh no! The cup fell on the ___ and broke.
in back of = There is a garden ___ our house. You can't see it from the front.
next to = My desk is ___ yours, so we can talk.
in front of = The teacher stands ___ the class and talks to us.
spider = The ___ has eight legs and catches flies in its web.
water = Fish live in ___.
web = The spider made a ___ to catch flies.
at once = "Come here ___! Don't wait!"
hands = I hold the ball with my two ___.
they = My mom and dad are at home. ___ are cooking dinner.
wash = I ___ my face with water and soap.
exercise book = I wrote my homework in my ___ with a pencil.
mad = He broke my toy, so I'm ___ at him.
heads = We throw a coin: is it ___ or tails? I see the queen's face on it!
tails = We throw a coin: is it heads or ___? I see the back side, with the number.
grape = One small, round purple ___ fell from the bunch.
grocery = Mom gets rice, milk and eggs at the ___ store.
store = We went to the shoe ___ to buy new shoes.
buy = I have ten dollars. I want to ___ that toy from the store.
laugh = His jokes are so funny that they make me ___.
cry = Don't ___! Here's a tissue for your eyes.
cry | to shout = "Help! Help!" the people on the sinking boat ___ out.
angry = Dad was ___ because I broke the window with my ball.
scared = I saw a ghost in the movie, and I was very ___.
plane = The ___ flies us across the ocean to Canada in twelve hours.
try on = "Can I ___ these pants to see if they fit?"
just right = This bed is not too hard and not too soft. It's ___!
lady = "Who's that ___ in the red dress?" "She's my teacher."
learn = We go to school to ___ to read and write.
study = I have a test tomorrow, so I have to ___ tonight.
soccer = In ___, you kick a black and white ball into the net.
warm = It's cold outside, but it's nice and ___ by the fire.
lose = Hold my hand in the park, or you will ___ your way.
sell = They ___ fruit at the market. I buy some from them.
noise = Shh! Don't make any ___. The baby is asleep.
bus stop = People stand in a line at the ___ to go to work.
wait = The bus isn't here yet. We have to ___ for it.
stingy = He has lots of candy, but he never shares. He's so ___!
generous = She gives toys and money to poor children. She's very ___.
park = Many people walk their dogs and sit on benches in the city ___.
park | to stop = There's no place to ___ the car near the shop.
people = Many ___ live in this city.
ticket = You need a ___ to see the movie. It costs ten dollars.
get on = The bus is here. Let's ___!
get off = This is our stop. Let's ___ the bus and walk home.
popcorn = I always eat a big box of ___ when I watch a movie.
push = He sits in the wagon, and I ___ it from behind.
child = She is only six years old. She is still a ___.
policemen = Two ___ caught the thief and took him to the police station.
policewomen = Two ___ in blue uniforms helped the girl find her mother.
bowl = She ate a big ___ of soup.
blanket = The bed is cold. Put another warm ___ on it.
look for = I can't find my key. Can you help me ___ it?
rag = Clean the dirty floor with this old ___.
package = The mailman brought a big ___ for me. What's in the box?
Hurry up! = We are late! "___ The train is leaving!"
put in = Open the box and ___ all your toys.
pocket money = My parents give me ten dollars of ___ every week.
pocket = I keep my key in the ___ of my pants.
flower = She smelled the pretty red ___ in the garden.
garden = Grandma grows roses and tomatoes in her ___.
land = The plane is coming down. It will ___ at the airport.
land | the dry = Frogs can live in water and on ___.
bell = The school ___ goes "ding, dong". Class is over!
playground = The slide and the swings are on the school ___.
principal = The ___ is the boss of all the teachers in our school.
classroom = There are thirty desks and a blackboard in our ___.
sweet = Sugar and honey are ___.
bike = I got on my ___ and rode it down the hill.
hole = There is a ___ in my sock. I can see my toe!
ring = I hear the phone ___. Can you answer it?
ring | You wear = He gave her a gold ___ to wear on her finger.
wheel = My bike can't go. The front ___ is broken and won't turn.
again = I didn't hear you. Please say it ___.
outside = It's stopped raining. Let's go ___ and play in the park!
asleep = Shh! The baby is ___. Don't wake her up.
perhaps = I'm not sure where Tom is. ___ he's at home.
upstairs = My bedroom is on the second floor. I go ___ to sleep.
men = There are two ___ and three women on the bus.
mailmen = The ___ carry bags of letters and ride green motorcycles.
women = There are two men and three ___ on the bus.
lazybones = "Get up, ___! You can't sleep all day!"
person = There is only one ___ in the room: me.
yard = Our dog runs on the grass in the ___ behind our house.
window = Look out of the ___ of the plane. You can see the clouds!
all = I ate ___ of the cookies. There are no more left.
dollar = A ___ has 100 cents.
far = My school is not near my home. It's very ___.
everyone = "Good morning, ___!" the teacher said to the whole class.
chocolate = I like milk ___. It's brown and sweet, and it gets soft in the sun.
prize = He won the race and got first ___.
right = Two plus two is four. That's ___!
right | the opposite = Don't turn left. Turn ___.
share = I have one cookie. Let's ___ it. Half for you and half for me.
free time = I like to draw and read in my ___, when I have no work.
noisy = The children are shouting. The room is very ___.
mailbox = I put the letter in the red ___ on the street.
minute = There are sixty seconds in a ___.
email = I wrote an ___ on my computer and sent it to my friend.
gate = We went into the garden through the ___.
jar = She put the cookies in a glass ___ and closed the lid.
refrigerator = Put the milk in the ___ to keep it cold.
shelf = Put the book back on the ___ on the wall.
wall = I put a map up on the ___ of my room.
teeth = Brush your ___ after you eat candy.
newspaper = Grandpa reads the ___ every morning to know the news.
silly = He put his pants on his head. What a ___ boy!
fridge = There's some cold juice in the ___.
hide-and-seek = Let's play ___! Close your eyes, count to ten, and find me!
apartment = I live in an ___ on the ninth floor of a tall building.
restroom = "Excuse me, where's the ___? I need to wash my hands."
basement = There is a room under our house. We go down the stairs to the ___.
hold = "___ my hand when we cross the street."
stand = There were no seats on the bus, so we had to ___.
building = Taipei 101 is a very tall ___.
exercise = Run or swim every day. You need ___ to be strong!
exercise | questions = Open your books and do ___ three on page ten.
together = We are good friends. We always walk to school ___.
stop = The light is red. Cars must ___.
knees = I bend my ___ to sit down. They are in the middle of my legs.
toes = I have five ___ on each foot.
airplane = The ___ has two big wings and flies people over the sea.
airport = We must be at the ___ two hours before our plane leaves.
excuse me = "___, where is the train station?"
touch = "Don't ___ the pan! It will burn your hand."
football = In American ___, players wear helmets and run with the ball.
quick = He finished his dinner in two minutes. That was ___!
pass = "I'm near the net! ___ the ball to me!"
pass | to do well = You must study hard to ___ the test.
goal = He kicked the ball into the net. It's a ___!
restaurant = Let's eat out tonight at the new Italian ___.
jacket = It's a little cold. Wear a ___ over your T-shirt.
plate = She put some rice and meat on my ___.
spoon = I eat my soup with a ___.
knife = Be careful! Don't cut your finger with that ___.
fire = The house is on ___! Call for help!
fire | to tell = The boss is going to ___ him because he is always late.
ladder = He climbed up the ___ to fix the roof.
well | in a good = She won the singing contest. She sings very ___.
well | not sick = I was sick last week, but I'm ___ now.
nest = The bird sits on its eggs in the ___.
chimney = Santa comes into the house down the ___ on the roof.
inside = It's raining. Let's stay ___ the house and play.
paper = Take out a pen and a piece of ___ and write your name on it.
fill = "___ this cup with water, please."
sink = Put the dirty dishes in the ___ in the kitchen.
faucet = The ___ is dripping. Turn it off so we don't lose water.
turn on = It's dark. Please ___ the light.
fold = "___ the paper in half and cut out a heart."
turn off = It's hot in here. Please ___ the heater.
radio = I listen to songs and the news on the ___. It has no pictures.
tooth = My baby ___ fell out, and I put it under my pillow.
toothache = I ate too much candy, and now I have a ___. I must see a dentist.
easy = The test was very ___. We all got 100.
upside-down = The bat hangs ___, with its head at the bottom.
grass = The cow eats green ___.
horse = The cowboy got on his ___ and rode away.
basketball = In ___, tall players throw the ball through a high ring.
talk = I ___ to my friend on the phone every night.
ear = He said something softly in my ___, and only I could hear it.
eye = I closed one ___ to look into the telescope.
mouth = "Open your ___ and say 'Ahh'," said the dentist.
foot = He has a sock on his left ___.
feet = My ___ hurt because my new shoes are too small.
flat = My tire has no air in it. It's ___.
tire = There's no air in the front ___ of my bike.
bubbles = I blow soap ___, and they fly up in the air and pop.
basin = She washes her clothes in a big round ___ with soap and water.
pump up = My tire is flat. I need to ___ the tire with air.
stone = He threw a small ___ into the lake.
movie = We saw a funny ___ on a big screen and ate popcorn.
mouse = The cat ran after the little gray ___.
movie theater = We sat in the dark ___ and watched a film on the big screen.
seventy = Fifty, sixty, ___, eighty.
windows = Close all the ___. It's raining, and the water is coming in!
fire station = The red fire trucks are at the ___.
museum = We saw old pictures and dinosaur bones at the ___.
library = You can borrow books from the ___, but you must be quiet there.
post office = I went to the ___ to buy stamps and mail a letter.
bank = My father keeps his money in the ___.
police station = The policeman caught a thief and took him to the ___.
police officer = A ___ in a uniform stopped the car because it was going too fast.
hospital = He broke his leg, so they took him to the ___.
stick = I threw a ___, and my dog ran to bring it back.
hill = Jack and Jill went up the ___ to get some water.
jump rope = She can ___ 100 times without stopping. Her feet never touch the string.
computer = I use a mouse and a keyboard with my ___.
office = My mother works at a desk in a big ___ in the city.
telephone = The ___ is ringing. Pick it up and say "Hello?"
cellphone = I carry my ___ in my pocket so people can call me anywhere.
call = I will ___ you on the phone tonight.
call | to say = I heard Mom ___ my name from the kitchen: "Tom! Dinner!"
birthday = I'm ten today! It's my ___!
card = I made a birthday ___ for Mom and wrote "I love you" in it.
answer = "What's the ___ to number five?" "It's twenty-six."
ask = If you don't understand, ___ the teacher a question.
find = I looked everywhere, but I can't ___ my keys.
sick = He has a cold, so he feels ___ and has to stay in bed.
enjoy = I love this book. You will ___ it, too!
party = Everyone sang and ate cake at my birthday ___.
cookies = Mom baked some ___ with bits of chocolate in them.
lemonade = I mixed lemons, sugar and water to make ___.
candles = There are ten ___ on my birthday cake. I'll blow them out!
blow out = Make a wish and ___ the candles.
cheers = Everyone held up a glass, said "___!" and drank.
shout = Don't ___! I can hear you. I'm right here.
hip = She stood with one hand on her ___ and looked angry.
branch = A bird sat on the ___ of the tree.
climb = Monkeys can ___ trees with their hands and feet.
store-room = We keep old boxes and tools in the ___, and nobody sleeps there.
flashlight = The lights went out, so Dad used a ___ to see in the dark.
rest = You look tired. Sit down and ___ for ten minutes.
tennis = In ___, you hit a small yellow ball over a net.
sports = Soccer, tennis and basketball are my favorite ___.
sometimes = I don't walk to school every day, but ___ I do.
river = The water in the ___ runs down to the sea.
fishing = Grandpa goes ___ by the lake with his long rod. He got three big ones!
sugar = I put some ___ in my tea to make it sweet.
first = January is the ___ month of the year.
second = February is the ___ month of the year.
third = March is the ___ month of the year.
eighty = Sixty, seventy, ___, ninety.
teapot = She poured hot tea from the ___ into my cup.
bottle = He drank a ___ of water after the race.
dance = When I hear music, I move my feet and ___.
different = These two pictures are not the same. They are ___.
slices = Cut the bread into thin ___, one for each of us.
bread-knife = She used a long ___ to cut the loaf.
spot = My white dog has one black ___ on his back.
coffee-pot = There's no more coffee in the ___. Please make some more.
hike = We took a long ___ in the mountains and saw many trees.
sale = These shoes are cheap today. They are on ___!
love = I ___ my mom very much. I give her a big kiss every day.
chalk = The teacher writes on the blackboard with a piece of ___.
paint = I ___ pictures with a brush.
paint | artists = She put some red ___ on her brush and made a picture.
paint | the wet = Don't touch the wall. The ___ is still wet!
nose = I smell with my ___.
eyes = Close your ___ and go to sleep.
arm = My hand is at the end of my ___.
ink = There's no ___ in my pen. It doesn't write.
pumpkin = We cut a face in a big orange ___ for Halloween.
left = Most people write with the right hand, but I use my ___ hand.
music = She plays the piano. I love to listen to her ___.
photo = Look at the camera and smile! I'm going to take your ___.
kid = He's only a ___. He's six years old.
glue = I stuck the two papers together with ___.
lamp = Turn on the ___ on your desk when you read at night.
last = Z is the ___ letter of the alphabet.
last | to go on = The movie will ___ for two hours.
parent = "Please ask a ___, your mom or your dad, to write a name here."
shopping-list = I wrote "eggs, milk, bread" on my ___ before I went to the store.
cupboard = The clean cups and plates go on the shelves in the ___.
honey = Bees make sweet, yellow ___.
alone = There is no one else in the house. I'm home ___.
bookstore = You can buy storybooks at the ___.
supermarket = We push a cart in the ___ and fill it with food.
department store = The ___ has many floors: clothes on two, toys on five.
spill = "Be careful! Don't ___ the milk on the floor!"
bake = I'm going to ___ a cake in the oven.
butter = I put some yellow ___ on my hot bread. It's made from milk.
flour = To make bread, you need ___, water and salt.
tin = The cookies are in a round metal ___ with a lid.
market = We buy fresh fish and vegetables from the people at the ___.
butterfly = The ___ has beautiful, colorful wings and flies from flower to flower.
ninety = Seventy, eighty, ___, one hundred.
rice = We eat ___ in a bowl with chopsticks. It's small and white.
lemon = A ___ is yellow and very sour.
peach = A ___ is a soft, sweet pink fruit with a big seed inside.
toothpaste = I put some ___ on my toothbrush.
carrot = The rabbit is eating a long orange ___.
potato = Fries are made from a ___.
soap = Wash your hands with water and ___.
meat = We get ___ from cows and pigs. Some people don't eat it.
beans = We make tofu from yellow ___.
bite = Be careful! That dog may ___ you with its sharp teeth.
noodles = I like to eat long, thin ___ in beef soup.
pork = The meat from a pig is ___.
chicken = KFC sells fried ___.
pie = Grandma put apples in the ___ and baked it.
salad = I washed the green vegetables, cut them, and made a ___.
bye = "I have to go now. ___!" "See you tomorrow!"
key = I can't open the door without my ___.
dumpling = A ___ has meat inside a thin white skin. We put it in hot water to cook it.
forget = Write it down so you don't ___ it.
change = I gave her $10 for a $7 book, and she gave me $3 ___.
change | to become = In fall, the leaves ___ from green to red.
change | to take = The light doesn't work. Dad has to ___ the bulb.
grandpa = My ___ is my dad's father. He has white hair and tells good stories.
grandma = My ___ is my dad's mother. She has white hair and bakes good cakes.
snow = In winter, white ___ falls from the sky.
buttons = My shirt has six small round ___ down the front.
pipe = The water comes into the house through a long metal ___.
hippo = The big, fat ___ opens its huge mouth in the river in Africa.
soup = I need a spoon to eat my hot ___.
vegetables = Carrots, beans and potatoes are ___.
turtle = The ___ walks slowly and hides its head in its hard shell.
zebra = A ___ looks like a horse with black and white stripes.
rabbit = The ___ has long ears and a short tail and loves carrots.
sleepy = It's very late. I can't keep my eyes open. I'm so ___!
television = We sat on the sofa and watched the news on ___.
story = Mom reads me a bedtime ___ about a princess and a frog.
why = "___ are you crying?" "Because I lost my dog."
whale = The blue ___ is the biggest animal in the ocean.
map = I'm lost. Let's look at the ___ to find the way.
capital = Tokyo is the ___ of Japan.
Paris = The Eiffel Tower is in ___.
hundred = Ninety-nine and one make one ___.
Chinese = "Ni hao" means "hello" in ___.
London = Big Ben is a famous clock in ___, England.
Rome = ___ is the capital of Italy.
Berlin = ___ is the capital of Germany.
America = He's from New York. He's from ___.
Washington D.C. = ___ is the capital of the U.S.A.
careless = He forgot to write his name on the test. He's so ___!
mistake = Two plus two isn't five. You made a ___.
cover = The name of the book is on its front ___.
cover | to put = "Please ___ your mouth when you cough."
never = A fish can ___ walk, not even one time.
always = The sun ___ comes up in the east, every single day.
neat = Her desk is clean, and everything is in its place. It's very ___.
early = School starts at eight, but he came at seven. He was ___.
well behaved = The children sit still and listen to their teacher. They are ___.
smart = He learns everything fast and gets 100 on every test. He's very ___.
soldier = The ___ carries a gun and fights in a war.
sofa = Three people can sit on this long, soft ___ in the living room.
French fries = I dip my hot, long, thin ___ in ketchup.
blackboard = The teacher wrote the answer on the ___ with chalk.
spring = It gets warm and flowers come out in ___, after winter.
summer = School is out, and we swim in the sea in ___, the hottest time of the year.
fall = The leaves turn red and drop from the trees in ___.
winter = It's cold and it snows in ___.
season = Summer is my favorite ___ of the year.
dry = It hasn't rained for a month. The ground is very ___.
windy = It's so ___ that my hat flew away!
freezing = It's zero degrees outside. It's ___!
T-shirt = It's hot. He's wearing a ___ with short sleeves and a picture on it.
sweater = Grandma made me a warm wool ___ for winter.
rainbow = After the rain, we saw a ___ with seven colors in the sky.
semester = There are two parts in a school year. The first ___ starts in September.
year = There are twelve months in a ___.
begin = The movie will ___ at six and finish at eight.
end = The movie starts at six. It will ___ at eight.
vacation = There's no school in July. We're going to the beach for our summer ___.
naughty = The ___ boy pulled the cat's tail and hid his sister's shoes.
tidy = Put your toys away and make your room ___.
January = The first month of the year is ___.
February = The month after January is ___. It has 28 or 29 days.
March = The month between February and April is ___.
April = The month after March is ___.
May = The month after April is ___.
June = The month after May is ___.
month = March is the third ___ of the year.
typhoon = A big ___ with strong wind and rain hit Taiwan. We had no school!
zero = Five take away five is ___.
Britain = London is the capital of Great ___.
north = On most maps, ___ is at the top.
south = On most maps, ___ is at the bottom.
shine = On a clear night, the stars ___ in the sky.
east = The sun comes up in the ___.
wind = The ___ blew my hat off my head.
west = The sun goes down in the ___.
rain = Take an umbrella. It's going to ___.
rarely = He doesn't like movies. He ___ watches them, maybe once a year.
forest = Many trees grow in the ___, and bears live there.
July = The month after June is ___.
August = The month after July is ___.
September = The month after August is ___.
October = The month after September is ___. Halloween is on its last day.
November = The month between October and December is ___.
December = The last month of the year is ___.
day = There are twenty-four hours in a ___.
night = The moon comes out at ___.
morning = I get up at seven in the ___ and eat breakfast.
usually = I ___ walk to school, but today I took the bus.
stay = "Don't go. Please ___ here with me!"
noon = At ___, it's twelve o'clock, and we have lunch.
afternoon = School is over at four in the ___.
arrive = The train left at two. It will ___ in Taipei at four.
evening = We watch TV in the ___, after dinner.
housework = I wash the dishes and mop the floor. I help my mom with the ___.
shower = I'm dirty. I'm going to stand under the hot water and take a ___.
sing = Let's ___ a song together! La, la, la!
trash = Throw that old paper in the ___.
song = "Happy Birthday" is a ___ that everyone can sing.
singer = She has a beautiful voice. She's a famous ___.
sweep = Take a broom and ___ the floor.
quarter = It's 3:15. It's a ___ past three.
half = It's 3:30. It's ___ past three.
tonight = I can't go out in the day, but I can see you at eight ___.
snake = The long ___ has no legs. It moves on its belly.
station = The train stops at the next ___.
walk = I don't take the bus. I ___ to school on my own two feet.
taxi = We were late, so we stopped a yellow ___ and told the driver where to go.
question = Put up your hand if you have a ___ to ask.
drive = You must be eighteen to ___ a car.
suddenly = It was quiet. Then ___ there was a big "bang!"
get out = There's a fire in the house! We must ___ fast!
worker = My uncle makes shoes in a factory. He's a good ___.
drum = He hits the ___ with two sticks. Boom, boom!
dream = Last night I had a ___ that I could fly. Then I woke up.
start = The first class will ___ at eight.
start | to turn = Turn the key to ___ the car.
chase = My dog likes to ___ cats, but they run too fast.
scary = The movie about ghosts was so ___ that I hid my face.
on time = The train leaves at nine. We came at nine, not late. We were ___!
strawberry = A ___ is a small, sweet red fruit with tiny seeds on the outside.
sport = Tennis is a ___. So is soccer.
backyard = We have a tree and a swing in the ___ behind our house.
footprint = Someone walked here. There's a ___ in the sand.
terrible = This soup is ___! I can't eat it.
weekend = There's no school on the ___, on Saturday and Sunday.
tomorrow = Today is Monday, and ___ is Tuesday.
yesterday = Today is Monday, and ___ was Sunday.
waiter = He works in a restaurant and brings us our food. He's a ___.
waitress = She works in a restaurant and brings us our food. She's a ___.
circus = We saw funny clowns and elephants in the big tent at the ___.
forecast = The weather ___ says it will rain tomorrow.
skin = A snake's ___ is dry. A baby's is soft.
welcome = "___ to our home! Please come in!"
word = "Cat" is an English ___ with three letters.
next = I'm in the second grade now. ___ year I'll be in the third grade.
watchmaker's = My watch is broken. I'll take it to the ___ to fix it.
fix = My bike is broken. Dad can ___ it.
put together = There are 100 parts in this toy car. Can you ___ all the parts?
pieces = The glass fell and broke into many small ___.
travel = I like to ___ to other countries by plane.
mountain = Mount Everest is the highest ___ in the world.
amusement park = We went on all the fast rides at the ___.
wonderful = The food, the music, the people: it was a ___ party! We loved it.
sea = Fish and whales live in the ___.
ship = A big ___ carried 2,000 people across the ocean.
downstairs = My room is on the second floor. I go ___ to the kitchen to eat.
rush = I got up late, so I had to ___ to school.
address = "What's your ___?" "It's 12 Park Road."
helmet = You must wear a ___ on your head when you ride a motorcycle.
score = "What's the ___ of the game?" "It's five to three."
home run = He hit the baseball out of the park! It's a ___!
pitch = Baseball: you ___ the ball, and I hit it with my bat.
fresh = These eggs are ___. The hen laid them this morning.
history = In ___ class, we learn about kings and old wars.
poem = Roses are red, violets are blue: that is the start of a ___.
wood = The table is made of ___ from a tree.
suit = My father wears a black ___ and a tie to the office.
assistant = The boss has a young ___ who helps him with his work.
notebook = I write down what the teacher says in my ___.
globe = The ___ on my desk is round and shows all the countries of the world.
bookshelf = I have fifty books on the ___ in my room.
board = Come up here and write your answer on the ___.
size = "What ___ are your shoes?" "They're a seven."
huge = An elephant is a ___ animal.
alien = The green ___ came from Mars in a UFO.
hiking = We went ___ in the mountains. We walked for five hours.
bridge = We walk across the ___ to get over the river.
garage = Dad puts the car in the ___ at night.
attic = There are old boxes in the ___, right under the roof.
understand = "I don't ___ this question. Can you explain it?"
tourist = A ___ from Japan asked me how to get to Taipei 101.
stream = We can jump over this little ___ of water. It's not as wide as a river.
boil = ___ the water until it's very hot and full of bubbles.
absent = Tom is ___ today because he's sick at home.
professor = My aunt is a ___ who teaches at a university.
remember = I know her face, but I can't ___ her name.
leave = The bus will ___ at five, so don't be late.
wife = He loves his ___. They got married ten years ago.
run after = My dog likes to ___ the mailman down the street.
crunch = I bit into a big, hard apple with a loud ___.
next door = We don't have to go far. My friend lives ___.
gossip = She likes to ___ about other people when they aren't there.
pajamas = I put on my ___ before I go to bed.
finally = We waited and waited. After two hours, the bus ___ came!
pen pal = I have a ___ in Canada. We write letters, but we have never met.
send = I will ___ you a card from Paris.
guitar = He plays the ___. It has six strings.
weigh = "How much do you ___?" "Forty kilos."
scale = I stood on the ___, and it said forty kilos.
slot = Put your coin in the ___ of the machine.
ocean = The Pacific is the biggest ___ in the world.
jet = The ___ flew so fast and loud over our heads!
mix = ___ yellow and blue paint, and you get green.
stir = Put sugar in your coffee and ___ it with a spoon.
teach = My mother's job is to ___ English to children.
cactus = A ___ is a green plant with sharp points. It lives in the desert.
violin = She holds the ___ under her chin and plays it with a bow.
chess = In ___, you move a king, a queen and a horse on a black and white board.
hug = I was sad, so Mom put her arms around me and gave me a big ___.
bow = In Japan, people ___ when they meet. They bend from the waist.
healthy = She eats well, sleeps well, and never gets sick. She is very ___.
piggy bank = I put a coin in my ___ every day to save money.
crocodile = A ___ has a long mouth full of big teeth and lives in the river.
alligator = An ___ is a big green animal with sharp teeth. It lives in Florida's rivers.
lighter = A cat is ___ than a horse. You can lift it.
darker = Black is ___ than gray.
hang = Please ___ your coat on the hook.
mark = The teacher put a red ___ next to the wrong answer.
hammer = Hit the nail with a ___.
nail = He hit the ___ into the wall with a hammer.
finger = She put the ring on her ___.
bandage = The nurse put a ___ on my cut to stop the blood.
loaf = Mom bought a ___ of bread.
tower = The princess lived at the top of a tall stone ___.
ice = When water gets very cold, it turns into ___.
leak = There's a ___ in the roof, and rain is coming in!
feed = I ___ my dog two times a day. He eats meat.
showery = It rains a little, then stops, then rains again. It's a ___ day.
scene = The last ___ of the movie was very sad. We all cried.
captain = The ___ tells everyone on the ship what to do.
practice = I ___ the piano every day so I can play better.
choose = There are ten flavors of ice cream. Which one will you ___?
band = He plays the drums in a rock ___ with three friends.
voice = She has a beautiful ___. I love to hear her sing.
member = I play for the school team. I'm a ___ of the team.
sour = This lemon is so ___ that I can't eat it!
bitter = Black coffee with no sugar tastes ___.
loud = The music is too ___! It hurts my ears.
metal = Cars and keys are made of ___.
moth = A ___ looks like a butterfly, but it flies at night to the light.
cement = The workers mixed ___, sand and water to make a wall.
dentist = My tooth hurts. I have to go to the ___.
neighbor = My ___ lives in the house next to ours.
toothbrush = I clean my teeth with a ___.
plastic = This bottle isn't made of glass. It's made of ___, so it won't break.
liquid = Milk is a ___. So are water and juice.
light bulb = The lamp doesn't work. It needs a new ___.
solid = Water is a liquid, but ice is a ___.
beard = Santa has a long white ___ on his chin.
kind = She takes care of lost dogs and helps old people. She's very ___.
kind | "What = "What ___ of music do you like?" "Rock and pop."
bottom = The stone went down to the ___ of the lake.
tongue = The doctor said, "Open your mouth and put out your ___."
headache = The noise gives me a ___. My head hurts!
awful = The food was ___. Nobody could eat it.
medicine = I'm sick, so I must take this ___ three times a day.
poison = Don't drink that! It's ___, and it will kill you!
superhero = Superman is a ___. He can fly, and he saves people.
fever = His head is very hot. He has a ___ of 39 degrees.
single = He has no wife. He's ___.
married = They got ___ last year, and now they have a baby.
rich = He has five houses and ten cars. He's very ___.
poor = They are very ___. They have no money for food.
back seat = Mom drives, and the kids sit in the ___.
clinic = I'm sick. I went to a small ___ near my house to see the doctor.
boss = My ___ tells me what to do at work.
machine = A washing ___ cleans our clothes.
silence = Nobody said a word. There was only ___.
Tibet = ___ has very high mountains. People call it "the roof of the world".
breathe = Fish can ___ in water, but people need air.
gravy = She put hot brown ___ on the meat and potatoes.
pour = "Please ___ me a cup of tea."
parents = My ___ are my mom and dad.
husband = She loves her ___. They got married ten years ago.
nephew = My sister's son is my ___.
niece = My sister's daughter is my ___.
nervous = I have a big test tomorrow. My hands are cold, and I feel ___.
wedding = She wore a white dress at her ___ and married Tom.
bench = We sat on a long wooden ___ in the park.
act = He wants to ___ in a movie.
haircut = My hair is too long. I need a ___.
barber shop = Dad goes to the ___ to get his hair cut.
shave = My father has to ___ his face every morning, or he will have a beard.
bark = The dogs ___ when a stranger comes to the door.
teenager = She's fifteen years old. She's a ___.
argument = They shouted at each other. They had an ___.
special = Today is not like other days. It's very ___, because I'm getting a puppy!
gown = She wore a long white ___ to the ball, like a queen.
popular = Everyone likes this singer. She's very ___.
corner = The shop is on the ___, where the two streets meet.
melt = The ice cream will ___ in the hot sun.
lava = Hot red ___ came out of the top of the volcano.
volcano = The ___ blew up, and hot lava ran down its sides.
fight = "Don't ___! Stop hitting your brother!"
break up = They don't love each other now, so they are going to ___.
mirror = She looks at her face in the ___.
daily = He runs every day. It's his ___ exercise.
baby carriage = Mom pushes my little sister in the ___.
field = The farmer grows corn in this big ___.
necklace = She wears a gold ___ around her neck.
purse = She took some money out of her ___ and paid.
container = A box, a bottle or a jar is a ___.
kettle = Put the ___ on the stove. We need hot water for tea.
silver = The first prize is gold, and the second is ___.
gold = The first prize is ___, and the second is silver.
thief = A ___ took my bike last night!
prison = The thief has to stay in ___ for two years.
similar = The two sisters look ___. Almost the same, but not quite.
pattern = My dress has a ___ of red and white flowers, again and again.
guess = I don't know the answer, so I'll ___.
diary = I write in my ___ every night. It's my secret book.
frighten away = The farmer puts up a scarecrow to ___ the birds.
destroy = The fire will ___ the house. Nothing will be left!
cotton = This T-shirt is made of soft white ___ from a plant.
wool = We make ___ from the hair of sheep.
church = Some people go to ___ on Sunday to pray.
grocery store = We need eggs and rice from the ___.
period = At the end of a sentence, you put a ___.
explain = "I don't get it. Can you ___ it to me again?"
belief = It's my ___ that all people are good.
culture = Food, music and holidays are part of a country's ___.
common = Tom and Lee are very ___ names. Many people have them.
common | shared = We both love cats and music. We have a lot in ___.
traditional = Moon cakes are a ___ food. Our people have made them for hundreds of years.
hotel = When we travel, we sleep in a ___.
heat = I can feel the ___ of the fire on my face.
meaning = Look up the ___ of the new word in the dictionary.
wallet = Dad took his ___ out of his pocket and paid.
village = Only 200 people live in this small ___.
store room = We don't use these chairs now. Put them in the ___.
bakery = I can smell fresh bread from the ___.
butcher = We buy our meat from the ___.
weight = He eats too much, so he is putting on ___.
death = The dog was sad after the ___ of its owner.
slippers = Take off your shoes and put on these soft ___ in the house.
sneakers = I wear ___ to run and play sports.
population = The ___ of Taiwan is about 23 million.
scientist = A ___ works in a lab and studies how things work.
refuse = I asked him to help, but he will ___. He always says no.
insist = "No, no! I'll pay. I ___!"
join = "Can I ___ your game?" "Sure! Come and play with us!"
neighborhood = There are many shops and nice people in my ___, near my house.
program = My favorite TV ___ starts at eight.
date = "What's the ___ today?" "It's May 5."
ancient = The pyramids of Egypt are ___. They are 4,500 years old.
result = He didn't study. As a ___, he didn't pass the test.
mall = There are more than 100 stores in the new shopping ___.
stationery store = I bought pens, paper and an eraser at the ___.
modern = This is a new, ___ building, not an old one.
model = She walks down the runway in new clothes. She's a ___.
model | a good = He works hard and helps others. He's a ___ student for us to follow.
cupcake = This little ___ is just big enough for one person. It has a cherry on top.
invent = Edison didn't ___ the car, but he made many other new things.
inventor = Edison was a famous ___. He made many new things.
leather = These shoes are made of ___ from a cow's skin.
aircraft = A plane is an ___. So is a helicopter.
famous = Everybody in the world knows him. He's very ___.
bathrobe = After my shower, I put on a warm ___.
match = I'll light the fire with a ___.
human = A robot can talk, but it's not a ___ being.
describe = "Can you ___ the man?" "He was tall, with a black beard."
necessary = Water is ___ for life. We can't live without it.
drug store = I bought some medicine for my cold at the ___.
murder = The police caught the man for ___. He killed someone.
prefer = I like tea, but I ___ coffee.
avoid = Go early to ___ the traffic.
jog = I ___ slowly around the park every morning to stay healthy.
baby-sit = My aunt is going out, so I will ___ her little boy tonight.
elevator = I don't want to climb the stairs to the ninth floor. Let's take the ___.
steak = He ate a thick, juicy piece of beef. It was a big ___!
course = I'm taking a cooking ___. There are ten lessons in all.
yum = "___! This cake is so good!"
the measles = He has a fever and small red spots all over his skin. He has ___.
the flu = She has a high fever and a cough, and her body hurts. She has ___.
parrot = The green ___ can talk. It says "Hello! Hello!" from its cage.
volleyball = In ___, six players use their hands to hit the ball over a high net.
international = People from many countries fly in and out of an ___ airport.
flute = She blows into her long silver ___ to make music.
water-pistol = He filled his ___ at the sink, and now he's shooting at me. I'm wet!
pay = "How much do I have to ___ for this book?" "Ten dollars."
bright = The sun is so ___ that I can't open my eyes.
sailor = The ___ works on a ship and is at sea for months.
several = I've been there ___ times: five or six, I think.
complete = This sentence is not ___. It needs one more word.
carry = This bag is too heavy for me to ___.
return = You have to ___ this book to the library by Friday.
smile = The photographer said, "Look here and ___!"
same = The twins wear the ___ clothes. No one knows who is who.
cart = We push a shopping ___ around the supermarket.
follow = "I know the way. ___ me!"
remain = The others can go home, but you must ___ here.
copy = Don't ___ your friend's homework. Do your own!
town = Our ___ is bigger than a village, but smaller than a city.
donkey = A ___ looks like a small horse with long ears. It says "hee-haw".
middle = Noon is in the ___ of the day.
traffic = There's a lot of ___ on the road at five o'clock. The cars can't move.
photograph = He took a ___ of us with his new camera.
fence = There's a wooden ___ around our yard to keep the dog in.
active = She runs, swims and dances every day. She's very ___.
activity = Swimming is a fun ___ to do in the summer.
farmer = The ___ grows rice and keeps cows.
outgoing = He loves to meet new people and talk to them. He's very ___.
shy = She's too ___ to talk to people she doesn't know.
drama = She likes to act on a stage, so she joined the ___ club.
western = Hamburgers are ___ food. They come from Europe and America.
conversation = I had a long ___ with my friend. We talked for an hour.
rude = Don't talk with food in your mouth. It's ___!
problem = I have a big ___. I lost my key, and I can't get in!
put off = Do it today. Don't ___ your homework until tomorrow.
fail = If you don't study, you will ___ the test.
exam = We have to study hard for our final ___ in June.
casual = You don't need a suit. Wear ___ clothes, like jeans.
science = In ___ class, we learn about plants, animals and space.
cartoon = Mickey Mouse is a famous ___ mouse.
novel = This ___ is a 500-page story about a boy wizard.
classical = Mozart wrote ___ music. He lived long ago.
golf = In ___, you hit a tiny white ball into a hole in the grass.
million = A thousand thousands make one ___.
rare = This animal is very ___. There are only fifty left in the world.
borrow = "Can I ___ your pen? I'll give it back soon."
recent = This is a ___ photo. I took it last week.
internet = I play games with friends online, but the ___ is down now.
interest = She has a great ___ in music. She wants to know all about it.
unlucky = He lost his money and broke his leg on the same day. He's so ___!
iodine = The nurse put some brown ___ on my cut to clean it.
shut = "It's cold. Please ___ the door."
strange = I heard a ___ noise in the night. What could it be?
roll over = I'm teaching my dog to lie down and ___ on its back.
Europe = France, Italy and Germany are in ___.
war = The two countries are at ___. Many soldiers have died.
marry = He gave her a ring and asked, "Will you ___ me?"
fur = A bear has thick ___ to keep it warm.
untidy = His room is a mess, with clothes on the floor. It's very ___.
correct = Your answer is ___. You get ten points!
difficult = This question is too ___. Nobody can answer it.
uniform = All the students wear the same school ___.
message = He's not here now. Can I take a ___ for him?
garbage can = Don't throw paper on the floor. Put it in the ___.
pass along = Take one paper, and ___ the others to the next student.
straight = Use a ruler to draw a ___ line.
curly = Her hair isn't straight. It's ___, like a sheep's.
midnight = Cinderella had to go home at ___, when the clock said twelve.
recess = We play outside at ___, between two classes.
experience = He has ten years of ___ as a teacher.
string = Hold the ___ of your kite, or it will fly away.
reporter = The ___ asked questions and wrote about the fire for the newspaper.
desert = It's hot and dry in the ___, and there is sand all around.
plant = A tree is a ___. So is a flower.
survive = You can't ___ without water for more than a few days.
indoors = It's raining, so we have to play ___, not outside.
puppet = He puts his hand in the ___ and makes it talk.
cork = He pulled the ___ out of the wine bottle. Pop!
thirstily = He ran for an hour. Then he drank three glasses of water ___.
hungrily = He had no lunch. Then he ate a whole pizza ___.
funnily = The clown walked so ___ that we all laughed.
raffle ticket = I bought a ___ with the number 27 on it. I hope I win the prize!
amount = A small ___ of sugar is OK, but don't use too much.
ill = He's in the hospital because he's very ___.
the mumps = My face is big and round under my ears. I have ___.
get well soon = Your friend is sick. You write "___!" on a card.
embarrassed = I called my teacher "Mom" in class. My face got red. I was so ___!
bathtub = I fill the ___ with hot water and sit in it.
film = Did you see the new Harry Potter ___ at the movie theater?
glad = "I'm ___ to meet you!"
investigate = The police will ___ who took the money.
discover = Columbus sailed west and wanted to ___ new lands.
divide = If you ___ ten by two, you get five.
create = An artist can ___ something new from nothing.
carpet = There's a thick, soft ___ on the living room floor.
secretary = The boss's ___ answers the phone and types his letters.
combine = ___ red and blue, and you get purple.
sort = We have to ___ the trash: paper here, glass there.
unusual = A blue apple? That's very ___!
Russia = Moscow is in ___.
Russian = People in Moscow speak ___.
Mexico = ___ is the country just south of the U.S.A.
Africa = Lions, zebras and giraffes live in ___.
Asia = Japan, Taiwan and India are in ___.
South America = Brazil is the biggest country in ___.
North America = Canada and the U.S.A. are in ___.
on strike = The bus drivers want more money. They are ___, so there are no buses.
deliver = They ___ the pizza to our door in thirty minutes.
business = He has his own ___. He sells toys to stores.
primary = Children go to ___ school first, and then to high school.
crime = Stealing a car is a ___. You can go to prison for it.
strict = Our teacher is very ___. We can't talk or eat in class.
education = Everyone should go to school and get a good ___.
agree = You think it's good, and I think so, too. I ___ with you.
police chief = The ___ is the boss of all the police in the city.
robbery = There was a bank ___. Two men with guns took all the money.
traffic-jam = We sat in the car for two hours and didn't move. It was a ___.
concert = We went to a rock ___ and heard our favorite band play.
accident = Two cars hit each other. It was a bad ___.
race = He runs so fast that he always wins the ___.
muddy = It rained, and now the field is wet and ___. My shoes are brown!
polish = ___ your shoes until they shine.
slippery = Be careful! The floor is wet and ___. You may fall.
whoops = "___! I dropped my pen."
ouch = "___! I hit my finger with the hammer!"
what's up = "Hi, Tom! ___?" "Not much. How about you?"
dangerous = Don't play with fire. It's ___!
direct = You don't have to change planes. It's a ___ flight.
subway = The ___ is a train that runs under the city.
solve = Can you ___ this math problem?
lane = This road is wide. It has a fast ___ and a slow one.
future = Nobody knows what will happen in the ___.
focus on = Turn off the TV and ___ your homework.
ordinary = There's nothing special about him. He's just an ___ man.
work out = I go to the gym to ___ and get strong.
true = I'm not lying! My story is ___!
possible = It's not ___ to walk to the moon.
clap = The show was great. Everyone stood up to ___ their hands.
mechanic = Our car broke down, so we took it to a ___.
trick = He did a magic ___ and pulled a rabbit out of a hat.
brick = He put one red ___ on top of another to build a wall.
ground = An apple fell from the tree to the ___.
salesperson = The ___ in the shoe store helped me find my size.
ski = In winter, we ___ down the mountain on the snow.
skate = In winter, we ___ on the ice.
file = The secretary put the papers in a ___ with my name on it.
lock = ___ the door with your key when you leave.
stove = Mom is cooking soup on the ___.
tool = A hammer is a ___.
operate = He knows how to ___ this machine. He pushes a button, and it starts.
customer = "May I help you?" the salesperson asked the ___.
interview = I have a job ___ tomorrow. They will ask me many questions.
apply = If you want the job, you must ___ for it. Fill in this form.
waste = Turn off the tap! Don't ___ water.
price = "What's the ___ of this hat?" "It's ten dollars."
owner = "Who is the ___ of this dog?" "I am. He's mine."
support = We go to every game to ___ our team.
receive = You send a letter, and I ___ it.
discount = It was $10, but I got a 20% ___, so I paid $8.
blow up = We need to ___ thirty balloons for the party.
topic = Today's ___ is "My Family". Everyone will talk about it.
fee = You have to pay a small ___ to go into the museum.
separate = The twins don't sleep in the same room. They have ___ rooms.
iron = This gate is made of ___, so it's very strong and heavy.
celebrate = We'll have a party to ___ her birthday.
college = After high school, she wants to go to ___.
pack = We're leaving tomorrow. I have to ___ my clothes in my bag.
suitcase = I put my clothes in a ___ before I fly to Japan.
picnic = We sat on the grass and had a ___ with sandwiches and fruit.
sign = The ___ on the wall says "No Smoking".
salary = I work hard, and my boss pays me a good ___ every month.
hunt = Lions ___ zebras for food.
search = The police will ___ the house to find the stolen money.
front door = Someone is ringing the bell. Go and open the ___ of the house.
rule = "Don't run in the hall" is a school ___.
fortune = He's very rich. He made a ___ by selling computers.
believe = I don't ___ in ghosts.
lawyer = He's in trouble with the police, so he needs a good ___.
polite = She always says "please" and "thank you". She's very ___.
rain coat = It's raining. Put on your yellow ___ and go.
center = The sun is at the ___, and the earth goes around it.
pick = Don't ___ the flowers in the park. Leave them for others to see.
steal = Lock your bike, or someone will ___ it.
insect = An ant is an ___. It has six legs.
fireman = The ___ came in a red truck and put out the fire.
just in time = I ran to the train and got on ___, before the door closed.
seed = Put this small ___ in the ground, give it water, and a plant will grow.
climate = Taiwan has a warm, wet ___ all year.
marriage = My grandparents have had a long, happy ___. They got married fifty years ago.
shot = The nurse gave me a ___ in the arm. It hurt!
immediately = "Call the doctor ___! There's no time to wait!"
errand = Mom asked me to run an ___ and buy some eggs for her.
cream = I'd like some white ___ in my coffee.
storm = There was a big ___ last night with rain, wind and thunder.
injure = Wear a helmet so that you don't ___ your head.
van = Eight of us can ride in Dad's big ___.
cough = I have a cold. I sneeze and ___ all day.
street light = The ___ comes on at night so that people can see the road.
invite = I'm going to ___ ten friends to my party.
prepare = Mom is going to ___ dinner for twelve people.
furniture = Tables, chairs and beds are ___.
dessert = After dinner, we had ice cream for ___.
guest = You are a ___ in our house. Please sit down, and I'll bring you some tea.
mile = One ___ is about 1.6 kilometers.
magazine = I read about new cars in this ___. A new one comes out every month.
electricity = The TV and the lights need ___ to work.
switch = Press the ___ on the wall to turn on the light.
electric shock = Don't touch that wire with wet hands! You'll get an ___.
relative = My cousin is a ___ of mine.
dead = The plant had no water for a month. Now it's ___.
century = There are 100 years in a ___.
produce = Cows ___ milk.
material = "What ___ is this shirt made of?" "Cotton."
form = Write your name, age and address on this ___.
report card = My ___ shows that I got an A in English and a B in math.
formal = You must wear a suit to a ___ dinner.
factory = My uncle works in a ___ that makes cars.
express = This is an ___ train. It's fast and stops at only a few stations.
surprise = "Don't tell her about the party! It's a ___!"
comfortable = This sofa is so soft and ___ that I don't want to get up.
product = This company makes a new ___ every year. This year it's a phone.
wax = Candles are made of ___.
own | to have = He's very rich. His parents ___ three houses and a boat.
`,
  alike: `
kettle, teapot, coffee-pot
famous, popular
gift, toy, present
dangerous, scary
shelf, bookshelf
floor, ground
weekend, holiday
doctor, nurse
big, large, huge, tall, high
small, little, short, thin
begin, start
shut, close, turn off
open, turn on, start
happy, glad, excited
fine, good, great, nice, wonderful, well, cool, better, best, just right, happy, special
nice, kind, good, polite, generous
bad, terrible, awful, sick, poor
smart, clever
freezing, cold, chilly, iced, cool, ice, snow
hot, warm, heat, sunny, summer
river, stream, lake, sea, ocean, water, liquid
mommy, mom, mother, parent, parents, woman, lady
daddy, dad, father, parent, parents, man, sir
grandma, grandmother
grandpa, grandfather
goodbye, bye, good night
hello, hi, welcome, good morning
talk, speak, say, tell, conversation, shout, call, spell
look, watch, see, look at, looking at, notice, eyes, eye, sight, read
hear, listen, sound, ear
exam, test, question, exercise
difficult, hard, easy
correct, right, true, truth, just right
jog, run, race, exercise, hurry, rush, hurry up
chase, run after, follow, hunt
trash, garbage can, mess
kid, child, children, baby, boy, girl, teenager
people, person, human, everyone, man, woman, men, women, they
pretty, beautiful, cute, handsome, lady
angry, mad, angrily
present, gift, prize, surprise, birthday
quite, rather, very, really, so, a lot, totally, especially
perhaps, maybe, possible, whether
often, usually, always, sometimes, never, rarely, daily, every day, still, already, again, just, really, only
at once, immediately, now, in a flash, soon, quickly, just in time, hurry up, just, today
lots of, a lot of, many, much, a lot, several, few, some, any, little, a little, more, enough, no, every, each, all, both, two, another, other, my, your, his, her, our, their, its, this, that, these, those, the, one, a / an, nothing, which, whose, own
too, as well, also, and, or, but, instead
quick, fast, quickly, early
under, on, in, over, on top of, behind, in back of, beside, next to, near, inside, outside, across, between, in front of, at, above, by, through, around, opposite, here, there, over there, away, ahead, upside-down, with, without, downstairs, upstairs, middle, center, bottom, outside
for, with, from, about, like, because of, to, without, of
in, inside, indoors
outside, away, outdoors, backyard, yard
thank you, thank, thanks, welcome, please, never mind, of course, sure, yes, no, sorry, excuse me, congratulations, fine, maybe, perhaps, well, whoops, ouch, yum, of course, Oh dear, hurray, cheers, not, yet, OK
man, men, mailman, mailmen, policeman, policemen, police officer, police chief, fireman, boy
woman, women, policewoman, policewomen, girl, schoolgirl, lady
boy, schoolboy, son, student
tooth, teeth
foot, feet, toes
sick, ill, well, healthy, sore, tired, weak, bad, hurt, fever, cold, the flu, the measles, the mumps
healthy, well, strong, fine
forest, woods, wood, tree
photo, photograph, picture, map
street, road, lane, way
shop, store, grocery, grocery store, supermarket, market, department store, mall, bakery, drug store, stationery store, watchmaker's, bookstore, butcher
rock, stone, brick, ground
story, novel, book, history, magazine
film, movie, program, drama, play, movie theater, cartoon, concert, act
cap, hat, helmet
coat, jacket, sweater, clothes, raincoat, rain coat, uniform
cook, bake, make, do, cooking, create, produce, prepare, boil
throw, pass, pitch, hit, kick, catch, swing
jar, can, bottle, container, tin, box, boxes, basket, cup, glass, bowl, tube
dish, plate, bowl
sofa, chair, bench, back seat, seat
suit, dress, gown, skirt, uniform, formal, wearing, clothes
bag, purse, wallet, schoolbag, pocket, suitcase, package, basket
crocodile, alligator
truck, van, car, taxi, bus
plane, airplane, aircraft, jet
boat, ship
bike, bicycle, motorcycle, scooter
wish, hope, want, would like, need, expect
like, love, enjoy, prefer, favorite, want, would like, need, have, popular, hate, get, buy, own, use, crazy about
can, must, have to, should, may, will, going to, shouldn't, can't, would like, could
because, since, but, although, so, therefore, while, when, during, as soon as, if, then, before, after, and, or, whether, anyway
solve, work out, fix, explain
mix, stir, combine, mix up, put together
untidy, dirty, muddy, mess, slippery
neat, tidy, clean, sweep, wash, straight, polish
sunny, bright, clear, light, clearly
quiet, silence, mute, silently
noisy, loud, noise, sound, voice
shout, cry, call, laugh
afraid, scared, frighten away, scary, nervous, worry, angry, shy, embarrassed, excited, sad, tired, thirsty, hungry, happy, sorry
funny, silly, fun, interesting, strange
interesting, fun, exciting, great, wonderful, boring, important, yummy, special, difficult, easy, yum
bored, boring, lazy
tired, sleepy, asleep, sleeping, fast asleep, sleep, stay, bed, go to bed
ready, prepare, pack
end, stop, finish, finally, last, result
first, primary, second, third, best, main
money, cash, change, pocket money, coin, dollar, price, fee, salary, bill, business
pay, spend, buy, sell, treat, collect
job, work, business, worker, operate, worker, errand, housework
boss, principal, leader, captain, president, police chief, owner, king
restroom, bathroom
shower, take a shower, bathtub, wash, rain, rainy, storm, showery
look out, be careful, hurry up, dangerous, carefully, watch
all, each, every, whole, entire, complete, everyone, full
exactly, totally, entirely, all the way, really
happen, take place, appear, begin, start, accident
discover, find, look for, search, investigate, try
invention, invent, create, make, inventor
get, receive, give, have, take, bring, catch, reach, hold, contain
offer, give, send, deliver, pass along, throw, share, lend, borrow, show, tell
carry, take, bring, deliver, hold
leave, go, away, run away, put off, start, get off, get out
return, come, back, come from, arrive, reach
wait, stay, remain, live, stop, last
travel, trip, visit, go, vacation, holiday, picnic, hiking, go hiking, hike, spend, ride, drive, fly, walk
town, city, village, country, capital, place, neighborhood, world, area, zone
America, the U.S.A., American, North America
England, Britain, English
note, message, letter, mail, email, mailbox, diary, card
relative, family, cousin, parents, parent, daughter, son, uncle, aunt, nephew, niece, brother, sister
husband, wife, marry, married, marriage, wedding, single
alone, single, leave alone, myself, yourself, himself
dead, death, murder, die, poison, war
fight, argument, war, hit, punch
crime, robbery, steal, thief, murder, prison
injure, hurt, sore, damage, cut, accident, destroy, broken
headache, toothache, sore throat, fever, cold, the flu, cough
medicine, iodine, bandage
doctor, nurse, dentist, scientist
clinic, hospital
advice, suggestion, suggest, idea, tell, conversation
believe, belief, think, know, agree, guess, claim, wonder, understand, hope
learn, study, teach, education, lesson, class, course, practice, review, read
school, college, class, classroom
teacher, professor, P.E. teacher, assistant
student, schoolboy, schoolgirl, students
desk, table
blackboard, board, chalk
pen, pencil, chalk, ink
clock, watch, watches
circle, ball, globe, wheel
insect, bee, butterfly, moth, ant, spider
rain boots, shoe, shoes, slippers, sneakers, socks
bed, bedroom
sticks, stick, branch
heart, love
fall, autumn
rice, congee, noodles
fries, French fries
hamburger, sandwich, bread, loaf, slices
candy, lollipop, sweet, sugar
cookie, cookies
cream, butter, ice cream, ice cream cone
grape, grapes, fruit
sheep, wool
fur, hair, wool
beard, shave, hair, haircut
barber shop, haircut
wall, fence, gate, door, front door
light, light bulb, lamp, candles, flashlight, street light
fire, match, light, blow out, candles, stove
break up, separate, divide
break time, recess, rest, free time
noon, afternoon, morning, evening, night, midnight, tonight, day, lunch
day, today, tomorrow, yesterday, week, weekend
year, years old, month, season, semester, century, week, period
quarter, half, minute, minutes, hour, piece, slices, bar, bunch, pair, sheet, loaf, bit
o'clock, time, clock
turn, line, order, next, last
join, belong, member, take
common, ordinary, popular, similar, same, usual
similar, same, like, both
different, other, unusual, strange, special, rare, opposite, another
missing, lose, forgot, forget
fold, bend, bow
curly, straight
modern, new, recent, fresh
old, ancient, traditional, classical
past, ago, history, before, the other day, yesterday, already, recent
future, tomorrow, will, going to, soon
in advance, before, early
hold, holding, pick up, carry, keep, catch
put down, put, put away, put in, put on
take out, take off, take, open
wear, wearing, put on, try on, dress, suit
go, move, walk, travel, come
push, pull, move, turn
throw, trash
climb, go up, rise, ladder
set, fall, put down
jump, jump rope, hip
sea shell, crab, sea gull, sand castle, beach
pet, animal, animals, dog, cat
rabbit, mouse, cat
plant, flower, tree, grass, seed, garden, bunch
garden, yard, park, playground, backyard, field, land, farm
hill, mountain, volcano
house, home, apartment, building, tower, castle, hotel
basement, attic, garage, store room, store-room
living room, sofa
museum, library
train, subway
station, bus stop
airport, plane
sports, sport, basketball, soccer, football, volleyball, tennis, golf, game, P.E., exercise
goal, score, win, home run
flute, piano, guitar, violin, drum, music, song, band, radio
sing, singer, song, music
artist, actor, actress, singer, model, painter
draw, paint, picture, color, write, spell
word, words, letter, message, language, form
sign, note, mark, form
information, news, newspaper, reporter, topic, history
reason, cause, why, because
who, what, when, where, why, how, which, whose, what color, how many, how much, what's, who's, what's up
I, me, my, mine
you, your, yourself
he, him, his, himself, he's
she, her
we, us, our, let's
they, them, their, they are, those, these, it
it, its, it is, this, that, there's, there are
French, France, Paris
Italian, Italy, Rome
German, Germany, Berlin
Russian, Russia
Asia, Europe, Africa, North America, South America, America, country, world
hit, knock, clap, touch, push, kick
care, mind, worry, love
angrily, thirstily, hungrily, funnily, busily, carefully, heavily, clearly, quickly, suddenly
prefer, choose, vote
fail, pass, lose, win
absent, present
melt, boil, burn
snowman, snow
Santa Claus, Christmas, reindeer, Merry Christmas, Christmas tree
trouble, problem, accident, mistake, mistaken
mistake, mistaken, wrong, trick
trick, pretend, hide
ability, can, support
help, support, assistant
machine, computer, robot, tool, system
telephone, cellphone, call
material, metal, plastic, cotton, wool, leather, wood, glass, cement, silver, gold, solid
smoke, pipe, chimney
rope, string, belt, tie
blow up, blow out, pump up
apply, interview
raffle ticket, ticket
celebrate, party, wedding, birthday, festival
Moon Festival, holiday, Lunar New Year, Christmas, Children's Day, vacation
weather, climate, forecast, season
windy, wind, storm, typhoon
freezing, zero
lava, volcano
well behaved, good, polite, quiet
naughty, rude, mean, noisy, bad
stingy, poor, mean
rich, generous
dirty, trash
crunch, bite, chew, eat, eating
drink, drinking, tea, coffee, coke, juice, milk, lemonade
meal, breakfast, lunch, dinner, food, course, dessert, restaurant
flower, bunch
`,
  real: `
abut aga agee agin ahed al alane alays aline aloe anther appel aria aril asea avid aways babbles bach backboard bail bal bane banket bans bard bared
baring barrow bas basan basen bason bass bast batcher bate battle bawl bay bead beat beck beech beer beg began begun bein bel belive bene bens berk
bes bet bete beth bets bettor bey biach bibbles bid bight bind bine bing bink birk bis bist biter bito bitte bittor bittur blae blee blet blockboard
boak boar bobbles bock bod boet bog boing bok boke boko boll bolt bon bona bond bondage bonk bonne bool boord boot bor bord borde bork bos bosket bot
bota botcher bote bother botte bouk bourd bouse bout bra brach brack brad brak brash brashes brawn breath bred breed breid bride brig brik broad brock
brunch brung buat buck bud bug buke bull bund bunk bur burd burk burrow bush bushes busket buss bust bute butt buttle cab caese cain calk calp cann
canter cany capitol captan carb caret cark carless carr carrat carrect carton caste cate causa causal caver cell centre centry cep cerate ceratin
cercus cere cert cess cete chally chang changa char chas chasse cheque chid chines choir chon chose chouse chuse cill cion circs cire cit cite clack
clam clan claver cleck click clip clod clomb clonic clop clotes cloths clover cluck coal coarse cob cock coil coit col coll collage collet colour coma
compete compter comte con conge coni coon coosin coot cop coppy cor cord core coreless corer corse cose cosh cot cote county coure coures cours cram
crame cranch crate crem creme crib crim crome cuke cull cundy cunt cur curch curd cure cureless curry curse curt curtain cush cutch dace dack dag
dairy daker darer daring dash data dato deary deck deed deer deg deid dell delver dering dey dick diddy dig dill dimpling diner dink dinkey dinking
discoer disk dissert dite dive diver divied dock dod doddy doer doily dol dor dorty dosh dote dour doy dram drave drew drier dross drove drover drow
drunk duad duar dud duddy dug duing dull dumping dunce dunner dush dusk easer eduction eech eery eeven eevn eevning elevon era eta exited exiting
exorcise eyas facet fae fallow fand fane fanny fare farer fash fashing fats faur fave faver favourite faw fax fe feal feat fed feer feezing fellow fen
fend fenny feod fer fere ferest ferm fest fet fete feu feud fice fidge fie fiend fier fil fila filed fille filo fin finer fini finny fino fir firemen
fires firk firman firmer fist fit fiver fleg flim flit flite flog flor flote flue fluor foe foid foil fon fond fone fore foreman forgat former formol
fother foud fox fra framer franc franco freeing frees freit friand friezing fris frise frist frit fro froes frosh frush fuel fumous fund furr fust
gade gam gama gamme gaol gape gapes gasses gat geal geat geest geld germen germin gest gild git gite glebe gled glee glid glob globi gloss glosses
goad god goel goest gonna goodby gool got grad grandam grat greet grein gren grey gride gripe gripes groat grope gropes gross grund gues gule gulf
gurl gust gut haar hade hads haed haet hag hake hale hall hallo hame han hant hap hare harry hart hause haw heathy heed heeds heid heids heir hele
hell helo hem heme hemmer hend hends hent hep herd hero herry herse hes het hew hid hied hild hillo hin hind hinds hing hint hippen hippy hire hiss
hive hoar hoer hog hogh hoise hoke hoking hola hollo holp hom homa homme homo hon hond honds hong hoor hoppy hore hors hos hose hove hule hull hullo
hum hummer hun hung hup hut idee inset inure inventer iodin jab jag jane jest jewellery jib jig jimp jor jot jug jun jut juts kack kay keck ked kete
kinda kit kittle knack knew kola kond kye lack lacker lader lag laigh lana lanch lang lare largo larn lase lat lather lati lats latte latter latu laud
lave lawer layer leaf lean leek leke leman lend leng lessen lest lettre leud leugh leva leve licker lien lig limp lin linch lind ling lino lite litter
load loather loave loft log loid loin loke lone loof loon los lote lotter lough luck lug luke lump lune lung lust lute mabe mach maill mak maki mako
mal mali malt mam mammy mand mane manges mangos mare marle marred mary mass massage massing mast mate materiel maul mavie max med meddle mein meining
mela mell mem mend mene mening merch mere merk mes mesic messing met meta mete meth metol metre meuse meve mich mid middy mien mike mil mill mille
milo milt mim mina mini mino minster minuet minuets miny mire mirk mis mist mitch mite mither mna moan moaning moat moch mod modal moer moil moke mole
moll molt mom mon mongoes mono mony moose mor mora mose moss mossing mote moue moues mous mousse moustache moy mud muddle muil mule mull mullion mum
mummy mun mungoes munster muon mure murk murry muse muss mussing mut mutch muti muts mux nam namu nane nat navel naw ned neg neighbour nene neon nete
nets nevel nied nit nite nithing noel noes nog noil nome non none noose nos nosy nota noting notionality nott noun nurs nut oar offie okay omelette
oner ono oor orang ower pace packet pairs pais palish pall paly pane pans pant pape papular papulation paras pares pars parse parson pas pash passible
pat patch pate pats patten paty pease pech peck pee peece peeces peer peg pelite pell pencel penk pents peris perk perse pest petty pi pia piani pice
picket pill pin pinguin pint pints pip pipa piper pipi pish piss pit pith piu pize plan plat pleas ploy poach pock poisson poll pome ponk ponts pope
poplar poppet porty posh poss potch potto practic practise prance praty prent prents preset princes prion programme protend puck pug puir pul pun punk
punts pure pures puris purs purty puss putt puy pya pyjamas quarer quate quicky quit quote rabbet raca rach rack rad rade radii rale rally ran rang
rani rape rase rash rast rater raun raver recant reck rede reech reed reedy reg rein reman ren resh retorn rets reuse riad rick rid rig rile rime rin
ripe roach roam roch rod rode roed roin rok role rom roma rong rood root rore rost rother roum rover rubbery rubbit ruck rud rued ruer rug ruin rume
rung ruse rust sack sacks sacred sade sae saft sailer sake sal sall sallad salle sally salve salver sam sama samp san sanger sank sar sared sate sav
sax scala scare scarred scarry scena scone scored scoter scouter scray scry seal seam seater secretory secund sed seen seep seeping seepy segar sei
sel sele self seme sen sene separata ser sere serry setal sett sex sey sh sha shart sharts shat shaw shere shes shet shew shewer shies shin shinne
shire shit shive shoat shoer shone shoo shool shoos shoot shore shots shott shove sice sices sicker sicks sida sider sift signer sik sile silene siler
sill similor simmer simular sin sind sine singe sippers sire siver ska skart skat sken skit skite skort slade slae slappers slat slaw slew slid slily
slit sliver sloid slove slut smeke smoko snaw sned snig snog snoke snowmen soar socs sod soddenly soke sold solder soldi sole soled solider solver som
soma sonce sone sonny soop sooth sora sori sorts sot soth sout sower sox soy spacial spader spall spart sparts spat sped spek spet spier spirt spirts
spit sprad sprang spred spreed sprig sprong sprung spurt spurts squire sri stack stacker stall stane stap stare starr stat statin stave steam steek
steel steil stela stell stend step stere stey sting stire stive stock stocker stomp stond stong stonne strang straught streight strig stroam stroy
strung stull stump sture sturt suck sucks sud sue sued suer suet sully summar sung sunk sunn sur sura swam swang swatch sweat sweeter swig swith swum
swung taals tabla tach tacket tae taels taes tain tais tak taka taki tale tame tan tank tao tare tared tarn tash tate tawer taxa tay teat tech tedy
tee tees teils tel teme tennes tennos tenty tern teste teth tets teuch teucher tewel thack thang theatre thee thees therefor thig thir thon thong
though thrae thraw threw thrid thristy throe thunk thus ti tick tied tier ties tike till tils ting tink tins tiro tirred toady tody toe togue toil
toils toke toll tome ton tore torn tose tost tow track trangle trap trat treck tret trie tried triffic trin tringle troat trock trop troth trough
troule trow tub tuba tuck tucket tun twa twoer typhon tyre umbrello unce unform upstirs vary verry vice villae vin vite vocation wab wadding wade wale
wan wand wander wanter ward wards waring wark wase wast wat wate watter weel weer weir weiring weka welk wen wend wether wets wex wey wha whae whare
wheal whee whet whin whit whither whops whore whoso whot wich widow widows wight wile willet winder winn winy wist wit witches wite woad woads wold
wont woops woos worm wost wot wox wudding wull yaar yam yerd yett yird yoghurt yogurt yom yus zabra zine zo zoa zona
`
};
