const { Telegraf } = require('telegraf')
const bot = new Telegraf('8248157051:AAGJ2nESBOrLNwPriUfrznNIQFgw6bD2-WU')
bot.start(function(ctx)
    {
        ctx.reply("Say my name!!")
    })
    bot.command('location',function(ctx){
        ctx.replyWithLocation(15.3692,75.1217)
    })
    bot.command('look',async function(ctx){
        try{
          await  ctx.replyWithAnimation('https://media1.tenor.com/m/f4GdZlibWnsAAAAC/ui-the-movie.gif')
        }catch(error){
            if(error)throw error;
        }
    })
    bot.launch()5