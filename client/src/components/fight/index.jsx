import { useState, useEffect } from 'react';
import { Alert, Box, Button, Divider, Paper, Typography } from '@mui/material';
import { getFighters } from '../../services/domainRequest/fightersRequest';
import { createFight } from '../../services/domainRequest/fightsRequest';
import NewFighter from '../newFighter';
import Fighter from '../fighter';

export default function Fight() {
    const [fighters, setFighters] = useState([]);
    const [fighter1, setFighter1] = useState(null);
    const [fighter2, setFighter2] = useState(null);
    const [fightResult, setFightResult] = useState(null);
    const [isFightLoading, setIsFightLoading] = useState(false);

    useEffect(() => {
        getFighters().then((data) => {
            if (data && !data.error) {
                setFighters(data);
            }
        });
    }, []);

    const onCreate = (fighter) => {
        setFighters((prev) => [...prev, fighter]);
    };

    const onStartFight = async () => {
        if (!fighter1 || !fighter2) {
            return;
        }

        setIsFightLoading(true);
        const data = await createFight({ fighter1: fighter1.id, fighter2: fighter2.id });
        setIsFightLoading(false);

        if (data && !data.error) {
            setFightResult(data);
        }
    };

    const getWinnerName = () => {
        if (!fightResult?.log?.length) {
            return '';
        }

        const lastRound = fightResult.log[fightResult.log.length - 1];

        return lastRound.fighter1Health > lastRound.fighter2Health
            ? fighter1?.name
            : fighter2?.name;
    };

    const fighter1List = fighter2 ? fighters.filter((f) => f.id !== fighter2.id) : fighters;
    const fighter2List = fighter1 ? fighters.filter((f) => f.id !== fighter1.id) : fighters;

    return (
        <Box sx={{ mt: 4 }}>
            <NewFighter onCreated={onCreate} />
            <Paper elevation={2} sx={{ width: '70%', mx: 'auto', mt: 3, display: 'flex', alignItems: 'flex-start' }}>
                <Fighter selectedFighter={fighter1} onFighterSelect={setFighter1} fightersList={fighter1List} />
                <Divider orientation="vertical" flexItem />
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', px: 2, pt: 2 }}>
                    <Button variant="contained" color="secondary" disabled={!fighter1 || !fighter2 || isFightLoading} onClick={onStartFight}>
                        {isFightLoading ? 'Fighting...' : 'Start Fight'}
                    </Button>
                </Box>
                <Divider orientation="vertical" flexItem />
                <Fighter selectedFighter={fighter2} onFighterSelect={setFighter2} fightersList={fighter2List} />
            </Paper>
            {fightResult && (
                <Paper elevation={2} sx={{ width: '70%', mx: 'auto', mt: 2, p: 2 }}>
                    <Alert severity="success">Winner: {getWinnerName()}</Alert>
                    <Typography variant="subtitle1" sx={{ mt: 2, mb: 1 }}>
                        Fight log
                    </Typography>
                    {fightResult.log.map((round, index) => (
                        <Typography key={`${fightResult.id}-${index}`} variant="body2">
                            Round {index + 1}: {fighter1?.name} hit {Math.round(round.fighter1Shot)}, {fighter2?.name} hit {Math.round(round.fighter2Shot)}. Health: {fighter1?.name} {Math.round(round.fighter1Health)}, {fighter2?.name} {Math.round(round.fighter2Health)}
                        </Typography>
                    ))}
                </Paper>
            )}
        </Box>
    );
}
