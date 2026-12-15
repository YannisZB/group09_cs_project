import milkImg from '../assets/milk.svg'
import breadImg from '../assets/bread.svg'
import bananaImg from '../assets/banana.svg'
import appleImg from '../assets/apple.svg'
import carrotImg from '../assets/carrot.svg'
import potatoImg from '../assets/potato.svg'
import eggImg from '../assets/egg.svg'
import chickenImg from '../assets/chicken.svg'
import cheeseImg from '../assets/cheese.svg'
import tomatoImg from '../assets/tomato.svg'

export type Food = {
  name: string
  image?: string
  colour?: string
  included?: boolean
  storage_tips: string[]
  use_up_ideas: string[]
}

export const foods: Food[] = [
  {
    name: 'Milk',
    image: milkImg,
    colour: '#E3F0FB',
    included: true,
    storage_tips: [
      'Store it in the fridge, at the back rather than in the door',
      'Keep it sealed when not being used',
      'Put it back in the fridge straight after use',
    ],
    use_up_ideas: ['Pancake or waffle batter', 'White sauce or cheese sauce', 'Rice pudding'],
  },
  {
    name: 'Bread',
    image: breadImg,
    colour: '#E8C99B',
    included: true,
    storage_tips: [
      'Keep it in a cool, dry bread bin, not the fridge',
      'Freeze half the loaf on the day you buy it',
      'Toast slices straight from frozen',
    ],
    use_up_ideas: ['Breadcrumbs', 'Toast', 'Croutons'],
  },
  {
    name: 'Bananas',
    image: bananaImg,
    colour: '#FFF59D',
    included: true,
    storage_tips: [
      'Keep them at room temperature, away from other fruit',
      'Separate them from the bunch to slow down ripening',
      'Peel and freeze them once they are very ripe',
    ],
    use_up_ideas: ['Banana bread', 'Smoothies', 'Banana pancakes'],
  },
  {
    name: 'Apples',
    image: appleImg,
    colour: '#DDF1E4',
    included: true,
    storage_tips: [
      'Keep them in the fridge to stay crisp for longer',
      'Store them away from other fruit and vegetables',
      'Remove any bruised ones so they do not spoil the rest',
    ],
    use_up_ideas: ['Stewed apple for porridge', 'Apple crumble', 'Baked apples'],
  },
  {
    name: 'Carrots',
    image: carrotImg,
    colour: '#FCD9A8',
    included: true,
    storage_tips: [
      'Cut off any green tops before storing',
      'Keep them in the fridge in a bag or container',
      'Revive limp carrots by soaking them in cold water',
    ],
    use_up_ideas: ['Soup or stew', 'Roasted carrot sticks', 'Grated into cakes or salads'],
  },
  {
    name: 'Potatoes',
    image: potatoImg,
    colour: '#D9C7A8', 
    included: true,  
    storage_tips: [
      'Keep them in a cool, dark, dry place, not the fridge',
      'Store them away from light so they do not turn green',
      'Do not wash them until you are ready to cook',
    ],
    use_up_ideas: ['Mashed potato', 'Jacket potatoes', 'Potato soup'],
  },
  {
    name: 'Eggs',
    image: eggImg,
    colour: '#F6E7CF', 
    included: true,   
    storage_tips: [
      'Keep them in the fridge in their box',
      'Check the best before date on the box',
      'Use the oldest eggs first',
    ],
    use_up_ideas: ['Omelette or frittata', 'Egg fried rice', 'Egg mayonnaise sandwiches'],
  },
  {
    name: 'Chicken',
    image: chickenImg,   
    colour: '#F3D9C4', 
    included: true,
    storage_tips: [
      'Keep raw chicken covered on the bottom shelf of the fridge',
      'Cook it or freeze it before the use-by date',
      'Defrost frozen chicken in the fridge, not on the worktop',
    ],
    use_up_ideas: ['Chicken curry', 'Stir fry', 'Chicken soup'],
  },
  {
    name: 'Cheese',
    image: cheeseImg,
    colour: '#FFE082',
    included: true,
    storage_tips: [
      'Wrap it in baking paper or keep it in an airtight container',
      'Store it in the fridge',
      'Grate it and freeze it if you will not finish it',
    ],
    use_up_ideas: ['Cheese on toast', 'Cheese sauce', 'Pasta bake'],
  },
  {
    name: 'Tomatoes',
    image: tomatoImg,
    colour: '#F8CFC8',
    included: true,
    storage_tips: [
      'Keep them at room temperature, out of direct sun',
      'Move very ripe ones to the fridge to slow them down',
      'Freeze them to use in sauces later',
    ],
    use_up_ideas: ['Pasta sauce', 'Tomato soup', 'Roasted tomatoes'],
  },
    {
    name: 'Strawberries',
    colour: '#F9C6CF',
    storage_tips: [
      'Keep them in the fridge, unwashed, in a container lined with kitchen paper',
      'Wash them just before eating, not before storing',
      'Remove any mouldy ones straight away so it does not spread',
    ],
    use_up_ideas: ['Smoothies', 'Stewed with porridge', 'Frozen for baking or desserts'],
  },
  {
    name: 'Grapes',
    colour: '#DCCFF0',
    storage_tips: [
      'Keep them in the fridge in a bag or container',
      'Leave them on the stalk and wash them only when you are ready to eat them',
      'Freeze them for a cold snack',
    ],
    use_up_ideas: ['Frozen grapes as a snack', 'Fruit salad', 'Blended into a smoothie'],
  },
  {
    name: 'Oranges',
    colour: '#FFCF99',
    storage_tips: [
      'Keep them in a fruit bowl for a few days, or in the fridge for longer',
      'Store them somewhere cool and dry',
      'Freeze the juice or the zest if you cannot use them in time',
    ],
    use_up_ideas: ['Fresh juice', 'Orange zest in baking', 'Orange slices in a salad'],
  },
  {
    name: 'Lemons',
    colour: '#F3F0A0',
    storage_tips: [
      'Keep them in a bag in the fridge to make them last longer',
      'Freeze the juice in an ice cube tray',
      'Freeze slices or zest for later use',
    ],
    use_up_ideas: ['Lemon water', 'Salad dressing or marinade', 'Lemon drizzle cake'],
  },
  {
    name: 'Avocados',
    colour: '#CFE5B8',
    storage_tips: [
      'Leave unripe avocados at room temperature until they soften slightly',
      'Move ripe ones to the fridge to slow them down',
      'Once cut, keep the stone in, wrap tightly and use within a day or two',
    ],
    use_up_ideas: ['Guacamole', 'Avocado on toast', 'Blended into a smoothie'],
  },
    {
    name: 'Onions',
    colour: '#EFD9C8',
    storage_tips: [
      'Keep them in a cool, dry, dark place, not in the fridge',
      'Store them away from potatoes, as each makes the other spoil faster',
      'Wrap a cut onion tightly or put it in a sealed container in the fridge',
    ],
    use_up_ideas: ['Caramelised onions', 'Onion soup', 'Added to a stew or curry'],
  },
  {
    name: 'Lettuce',
    colour: '#D6EFC9',
    storage_tips: [
      'Keep it in the fridge in a bag or container with a piece of kitchen paper to absorb moisture',
      'Wash it just before eating, not before storing',
      'Revive limp leaves by soaking them in cold water for a few minutes',
    ],
    use_up_ideas: ['Sandwiches and wraps', 'Added to soup or stir fry', 'Blended into a green smoothie'],
  },
  {
    name: 'Cucumber',
    colour: '#C4E8D4',
    storage_tips: [
      'Keep it in the fridge, wrapped or in a container',
      'Cover the cut end of a part-used cucumber and use it within a few days',
      'Use any soft or wrinkled ones quickly, as they go off fast',
    ],
    use_up_ideas: ['Salad', 'Tzatziki or raita', 'Infused water'],
  },
  {
    name: 'Broccoli',
    colour: '#BFDDB0',
    storage_tips: [
      'Keep it in the fridge, loosely wrapped or in a bag with a few holes',
      'Use it within a few days for the best taste',
      'Chop and freeze it if you will not use it in time, as it freezes well',
    ],
    use_up_ideas: ['Broccoli and cheese bake', 'Soup using the stalks too', 'Stir fry'],
  },
  {
    name: 'Mushrooms',
    colour: '#E4D6CC',
    storage_tips: [
      'Keep them in the fridge in a paper bag, not a sealed plastic one',
      'Wipe them clean and wash them only just before cooking',
      'Cook and freeze any you will not use in time',
    ],
    use_up_ideas: ['Mushroom omelette', 'Pasta sauce or risotto', 'Mushroom soup'],
  },
    {
    name: 'Pears',
    colour: '#E2EBB5',
    storage_tips: [
      'Leave hard pears at room temperature until they ripen',
      'Press gently near the stalk: if it gives slightly, it is ripe',
      'Move ripe pears to the fridge to slow them down',
    ],
    use_up_ideas: ['Stewed pears with porridge', 'Pear crumble', 'Blended into a smoothie'],
  },
  {
    name: 'Peppers',
    colour: '#F7BDB0',
    storage_tips: [
      'Keep them in the fridge in a bag or the salad drawer',
      'Use any soft or wrinkled ones quickly',
      'Slice and freeze them raw if you will not use them in time',
    ],
    use_up_ideas: ['Stir fry', 'Stuffed peppers', 'Roasted pepper sauce'],
  },
  {
    name: 'Butter',
    colour: '#FDEFB2',
    storage_tips: [
      'Keep it in the fridge, in its wrapper or a covered dish',
      'Store it away from strong-smelling foods, as it absorbs smells',
      'Freeze it if you will not use it before the date on the pack',
    ],
    use_up_ideas: ['Baking', 'Garlic butter', 'Melted over vegetables'],
  },
  {
    name: 'Yoghurt',
    colour: '#DDEEF0',
    storage_tips: [
      'Keep it in the fridge and use it by the date on the pot',
      'Cover opened pots and use them within a couple of days',
      'Check the pack for any specific advice once opened',
    ],
    use_up_ideas: ['Smoothies', 'Marinade for meat', 'Pancake or cake batter'],
  },
  {
    name: 'Rice',
    colour: '#EAE6D6',
    storage_tips: [
      'Keep uncooked rice in an airtight container in a cool, dry cupboard',
      'Cool cooked rice quickly, ideally within an hour, then keep it in the fridge',
      'Eat leftover cooked rice within a day and reheat it until piping hot',
    ],
    use_up_ideas: ['Egg fried rice', 'Rice pudding', 'Stuffed peppers'],
  },
  {
    name: 'Pasta',
    colour: '#F7E3A8',
    storage_tips: [
      'Keep dried pasta in an airtight container in a cool, dry cupboard',
      'Cool cooked pasta quickly and keep it covered in the fridge',
      'Eat cooked pasta within a day or two',
    ],
    use_up_ideas: ['Pasta bake', 'Pasta salad', 'Added to soup'],
  },
  {
    name: 'Bacon',
    colour: '#EDB8A8',
    storage_tips: [
      'Keep it in the fridge and use it by the date on the pack',
      'Once opened, wrap it tightly or reseal the pack and use it within a few days',
      'Freeze rashers separated by baking paper so they are easy to take out',
    ],
    use_up_ideas: ['Bacon sandwich', 'Added to pasta or soup', 'Chopped into an omelette'],
  },
  {
    name: 'Beef mince',
    colour: '#DDB5A5',
    storage_tips: [
      'Keep it covered on the bottom shelf of the fridge so it cannot drip onto other food',
      'Cook it or freeze it before the use-by date',
      'Defrost frozen mince in the fridge, not on the worktop',
    ],
    use_up_ideas: ['Bolognese', 'Chilli', 'Cottage pie'],
  },
  {
    name: 'Salmon',
    colour: '#FBCBB5',
    storage_tips: [
      'Keep raw salmon covered on the bottom shelf of the fridge',
      'Cook it or freeze it before the use-by date',
      'Defrost frozen salmon in the fridge, not on the worktop',
    ],
    use_up_ideas: ['Fishcakes', 'Salmon pasta', 'Flaked into a salad'],
  },
  {
    name: 'Sausages',
    colour: '#E6BFA0',
    storage_tips: [
      'Keep raw sausages covered on the bottom shelf of the fridge',
      'Cook them or freeze them before the use-by date',
      'Cook them all the way through until there is no pink and the juices run clear',
    ],
    use_up_ideas: ['Sausage casserole', 'Sausage pasta', 'Sliced into a frittata'],
  },
]