import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import { red, purple } from '@mui/material/colors';


const poison = red[500];
const grass = purple[400];

//O tipo retorna slots se tiver dois tipos são 2 slots

function PokeCard({ image, name, id, type1, type2}) {
  return (
    <Box
      component='article'
      sx={{
        p: 3,
        border: '2px solid #3863D2',
        borderRadius: '12px',
        maxWidth: '26%',
        width: '100%',
        textAlign: 'center',
      }}
    >
      <img src={image} alt={name} width={200}/>
      <Typography
        variant="h5"
        component="h2"
        sx={{
          textTransform: 'capitalize',
        }}
      >
        {name}
      </Typography>
      <Typography variant="body1" gutterBottom>
      {id}
      </Typography>
      <Box sx={{
        display: 'flex',
        gap: '0.5rem',
        justifyContent: 'center'
      }}>
        <Chip
          label={type1}
          sx={{
            backgroundColor: grass,
            color: 'white',
            textTransform: 'capitalize'
          }}
        />
        <Chip
          label={type2}
          sx={{
            backgroundColor: poison,
            color: 'white',
            textTransform: 'capitalize'
          }}
        />
      </Box>
    </Box>
  )
}

export default PokeCard;