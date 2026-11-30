// run with --> npm run containerWithMostWater
class ContainerWithMostWater {

    ContainerWithMostWater() {

    }

    maximumAreaBetweenPoints(height: number[]): number {
        let l = 0;
        let r = height.length - 1;
        let max = 0;
        while (l < r) {
          const area = (r - l) * Math.min(height[l], height[r]);
          max = Math.max(max, area);
          if (height[l] < height[r]) l++;
          else r--;
        }
        return max;
      }
    
}

console.log(new ContainerWithMostWater().maximumAreaBetweenPoints([1,8,6,2,5,4,8,3,7])); // --> solution 49
console.log(new ContainerWithMostWater().maximumAreaBetweenPoints([1,1])); // --> solution 1

