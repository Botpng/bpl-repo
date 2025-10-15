import React, { useState } from 'react';
import userImg from '../../assets/user-1.png'
import flagImg from '../../assets/report-1.png'
import AvailablePlayers from '../AvailablePlayers/AvailablePlayers';

const PlayerCard = ({ player, setAvailableBalance, availableBalance }) => {
    const [isSelected, setIsSelected] = useState(false)

    const handleSelected = (playerData) => {
        const playerPrice = parseInt(playerData.price)
        if (availableBalance < playerPrice) {
            alert("Not Enough Coins")
            return
        }
        setIsSelected(true)
        setAvailableBalance(availableBalance - playerPrice)
    }
    return (
        <div className="card bg-base-100 shadow-sm p-4">
            <figure>
                <img
                    src={player.
                        player_image}
                    alt="Player of a cricketer"
                    className='w-full h-[300px] object-cover rounded-b-xl' />
            </figure>
            <div className="mt-4">
                <div className="flex"><img src={userImg} alt="" /> <h2 className="card-title ml-2">{player.player_name
                }</h2></div>
                <div>
                    <div className='flex justify-between mt-4  border-b-1 border-gray-300 pb-3'>
                        <div className='flex items-center'>
                            <img className=' w-[20px] h-[20px]' src={flagImg} alt="" />
                            <span className='ml-2'>{player.
                                player_country}</span>
                        </div>
                        <button className='btn'>{player.player_role}</button>
                    </div>

                    <div className='flex justify-between font-bold mt-2'>
                        <span>Rating</span>
                        <span>{player.rating}</span>
                    </div>

                    <div className='flex justify-between mt-2'>
                        <span className=' font-bold'>{player.batting_style}</span>
                        <span>{player.
                            bowling_style}</span>
                    </div>

                </div>
                <div className="card-actions mt-1 flex justify-between items-center">
                    <p className='font-bold'>Price: $ {player.price}</p>
                    <button disabled={isSelected} onClick={() => { handleSelected(player) }} className="btn">{isSelected === true ? "Selected" : "Choose Player"}</button>
                </div>
            </div>
        </div>
    );
};

export default PlayerCard;