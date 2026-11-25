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
  storage_tips: string[]
  use_up_ideas: string[]
}

export const foods: Food[] = [
  {
    name: 'Milk',
    image: milkImg,
    colour: '#E3F0FB',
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
    storage_tips: [
      'Keep them at room temperature, out of direct sun',
      'Move very ripe ones to the fridge to slow them down',
      'Freeze them to use in sauces later',
    ],
    use_up_ideas: ['Pasta sauce', 'Tomato soup', 'Roasted tomatoes'],
  },
]