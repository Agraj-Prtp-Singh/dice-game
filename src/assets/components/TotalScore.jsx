import styled from "styled-components";

const TotalScore = ({ score }) => {
  return (
    <ScoreContaier>
      <main>
        <div>
          <h1>{score}</h1>
          <p>Total Score</p>
        </div>
      </main>
    </ScoreContaier>
  );
};

export default TotalScore;

const ScoreContaier = styled.div`
  text-align: center;
  max-width: 200px;

  h1 {
    font-size: 100px;
    line-height: 100px;
  }
  p {
    font-size: 24px;
    font-weight: 500px;
  }
`;
