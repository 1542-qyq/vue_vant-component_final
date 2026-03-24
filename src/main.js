import { createApp } from 'vue'
import '@vant/touch-emulator' // 引入触摸模拟器以支持PC端滑动
import { Lazyload } from 'vant'
import Vant from 'vant'
import './style.css'
import App from './App.vue'

// 按需引入Vant组件
import { 
  Search, 
  Sticky, 
  Sidebar, 
  SidebarItem, 
  Swipe, 
  SwipeItem,
  Grid,
  GridItem,
  DropdownMenu,
  DropdownItem,
  Tag,
  PullRefresh,
  Cell,
  CellGroup,
  Image as VanImage,
  Card as VanCard,
  Card,
  NavBar,Icon,Button,SwipeCell,
  ActionBar, ActionBarIcon, ActionBarButton 
} from 'vant'

const app = createApp(App)

// 注册组件
app.use(Search)
app.use(Sticky)
app.use(Sidebar)
app.use(SidebarItem)
app.use(Swipe)
app.use(SwipeItem)
app.use(Grid)
app.use(GridItem)
app.use(DropdownMenu)
app.use(DropdownItem)
app.use(Tag)
app.use(PullRefresh)
app.use(Cell)
app.use(CellGroup)
app.use(VanImage)
app.use(VanCard)
app.use(NavBar)
app.use(Card)
app.use(Icon)
app.use(Button)
app.use(SwipeCell)
app.use(ActionBar)
app.use(ActionBarIcon)
app.use(ActionBarButton)
app.use(Lazyload)
app.use(Vant)
app.mount('#app')