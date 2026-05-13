<template>
	<view class="board-list-out">
		<view v-if="listBoard.length>0">
			<view class="board-out" v-for="(item0,index0) in listBoard" :key="index0">
				<view :class="item1.line?'board-item-line':item1.single?'board-item-single board-item':'board-item'" v-for="(item1,index1) in item0" :key="index1"><span v-if="!item1.nameHidden">{{item1.name}}:</span>{{item1.value}}</view>
			</view>
		</view>
		<view v-else style="text-align: center;font-size: 13px;">暂无数据</view>
	</view>
</template>

<script>
	export default {
		data() {
			return {
				listBoard: [
					// [{
					// 	name: "aaaa",
					// 	value: 1111,
					// 	nameHidden: true,//不显示name
					// 	single: true//内容多的话加这个，700以下的屏幕单行显示，700以上的屏幕宽度33.3%
					//line:true,//无论大小屏都是单行显示
					// }]
				]
			}
		},
		props: ["list"],
		watch: {
			list: {
				handler(newName, oldName) {
					if (newName) {
						this.listBoard = newName
					}
				},
				deep: true
			}
		},
		mounted() {
			this.listBoard = this.list
		}
	}
</script>

<style scoped>
	.board-out {
		position: relative;
		width: calc(100%);
		background-color: #FFFFFF;
		border-radius: 4px;
		overflow: auto;
		margin: auto;
		margin-bottom: 10px;
		box-sizing: border-box;
	}

	.board-out {
		padding: 8px;
		color: #666666;
		font-size: 13px;
		position: relative;
		display: flex;
		justify-content: space-between;
		align-items: center;
		flex-wrap: wrap;
	}

	.board-item {
		line-height: 26px;
		width: 50%;
	}

	.board-item-single {
		line-height: 26px;
		width: 100%;
	}
	.board-item-line{
		width: 100%;
		line-height: 20px;
		padding:3px 0 ;
	}
	/* 700px以上的屏幕 */
	@media screen and (min-width: 700px) {
	.board-item {
		line-height: 26px;
		width: 33.3%;
	}
	.board-out{
		justify-content: left;
	}
	}
</style>
