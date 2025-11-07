import {useState, useEffect} from 'react'

import {
  MainContainer,
  Title,
  BmiLevelsImage,
  CardContainer,
  MeasurementsContainer,
  MeasurementCard,
  Measurement,
  Unit,
  MeasurementValue,
  ButtonsContainer,
  Button,
  ResultContent,
  ResultText,
} from './styledComponents'

const getBmi = (height, weight) => {
  const heightInMeters = height / 100
  const bmi = weight / heightInMeters ** 2
  return bmi.toFixed(2)
}

const BmiCalculator = () => {
  const storedHeight = JSON.parse(localStorage.getItem('height'))
  const storedWeight = JSON.parse(localStorage.getItem('weight'))
  const [height, setHeight] = useState(storedHeight !== null ? storedHeight:170)
  const [weight, setWeight] = useState(storedWeight !== null ? storedWeight:60)

  useEffect(() => {
    document.title = `Your BMI: ${getBmi(height, weight)}`
    localStorage.setItem("height", JSON.stringify(height))
    localStorage.setItem("weight", JSON.stringify(weight))
  })
 
  return (
    <MainContainer>
      <Title>BMI CALCULATOR</Title>
      <BmiLevelsImage
        src="https://assets.ccbp.in/frontend/hooks/bmi-levels-img.png"
        alt="bmi levels"
      />
      <CardContainer>
        <MeasurementsContainer>
          <MeasurementCard>
            <Measurement>Height</Measurement>
            <MeasurementValue>
              {height}
              <Unit>cms</Unit>
            </MeasurementValue>
            <ButtonsContainer>
              <Button onClick={()=>setHeight(prev=>prev-1)}>-</Button>
              <Button onClick={()=>setHeight(prev=>prev+1)}>+</Button>
            </ButtonsContainer>
          </MeasurementCard>
          <MeasurementCard>
            <Measurement>Weight</Measurement>
            <MeasurementValue>
              {weight}
              <Unit>kgs</Unit>
            </MeasurementValue>
            <ButtonsContainer>
              <Button onClick={()=>setWeight(prev=>prev-1)}>-</Button>
              <Button onClick={()=>setWeight(prev=>prev+1)}>+</Button>
            </ButtonsContainer>
          </MeasurementCard>
        </MeasurementsContainer>
        <ResultContent>
          BMI: <ResultText>{getBmi(height, weight)}</ResultText>
        </ResultContent>
      </CardContainer>
    </MainContainer>
  )
}

export default BmiCalculator
